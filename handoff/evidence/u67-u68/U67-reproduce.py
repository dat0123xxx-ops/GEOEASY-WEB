#!/usr/bin/env python3
"""Read-only GEOEASY GLB audit; writes U67-* audit/inspection artifacts only.

Run: python /workspace/work/u67-u68/U67-reproduce.py
Requires the already available numpy and Pillow. No renderer/browser/network.
The extracted JPEG is byte-for-byte original. Other JPEGs are explicitly
diagnostic views, never replacements for the app asset.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import struct
from datetime import datetime, timezone
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw


def digest(data):
    return hashlib.sha256(data).hexdigest()


def wrap(degrees):
    return (degrees + 180) % 360 - 180


def stats(values):
    values = np.asarray(values, dtype=float)
    return {"min": float(values.min()), "max": float(values.max()),
            "mean": float(values.mean()), "std": float(values.std())}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site", type=Path, default=Path("/workspace/sites/geoeasy"))
    parser.add_argument("--output", type=Path, default=Path("/workspace/work/u67-u68"))
    args = parser.parse_args()
    output = args.output
    output.mkdir(parents=True, exist_ok=True)
    source = args.site / "public/assets/geoeasy/earth.glb"
    data = source.read_bytes()
    magic, version, declared_length = struct.unpack_from("<III", data)
    assert magic == 0x46546C67 and version == 2 and declared_length == len(data)
    chunks, offset = [], 12
    document = binary = None
    while offset < len(data):
        length, kind = struct.unpack_from("<II", data, offset)
        payload = data[offset + 8:offset + 8 + length]
        chunks.append({"type": hex(kind), "payload_offset": offset + 8,
                       "length": length})
        if kind == 0x4E4F534A:
            document = json.loads(payload)
        elif kind == 0x004E4942:
            binary = payload
        offset += 8 + length
    assert offset == len(data) and document is not None and binary is not None

    def accessor(index):
        definition = document["accessors"][index]
        view = document["bufferViews"][definition["bufferView"]]
        dtype = np.dtype({5126: "<f4", 5125: "<u4", 5123: "<u2"}[definition["componentType"]])
        width = {"VEC3": 3, "VEC2": 2, "SCALAR": 1}[definition["type"]]
        return np.ndarray((definition["count"], width), dtype=dtype, buffer=binary,
                          offset=view.get("byteOffset", 0) + definition.get("byteOffset", 0),
                          strides=(view.get("byteStride", width * dtype.itemsize),
                                   dtype.itemsize)).copy()

    primitive = document["meshes"][0]["primitives"][0]
    position = accessor(primitive["attributes"]["POSITION"]).astype(float)
    normals = accessor(primitive["attributes"]["NORMAL"]).astype(float)
    uv = accessor(primitive["attributes"]["TEXCOORD_0"]).astype(float)
    indices = accessor(primitive["indices"]).reshape(-1, 3).astype(int)
    radius = np.linalg.norm(position, axis=1)
    latitude = np.degrees(np.arctan2(position[:, 2], np.hypot(position[:, 0], position[:, 1])))
    theta = np.degrees(np.arctan2(position[:, 1], position[:, 0]))
    nonpole = np.abs(latitude) < 89.99
    uv_latitude_error = latitude - (180 * uv[:, 1] - 90)
    uv_theta_error = wrap(theta - (360 * uv[:, 0] - 180))

    # The sole active scene has a single chain 0 -> 1 -> 2 -> 3 -> 4(mesh).
    matrix = np.eye(4)
    chain = []
    index = document["scenes"][document.get("scene", 0)]["nodes"][0]
    while True:
        node = document["nodes"][index]
        assert not any(key in node for key in ["translation", "rotation", "scale"])
        local = np.array(node.get("matrix", np.eye(4).flatten(order="F"))).reshape((4, 4), order="F")
        matrix = matrix @ local
        chain.append({"index": index, "name": node.get("name"),
                      "local_matrix_rows": local.tolist(),
                      "cumulative_matrix_rows": matrix.tolist()})
        if "mesh" in node:
            break
        assert len(node["children"]) == 1
        index = node["children"][0]
    minimum, maximum = position.min(axis=0), position.max(axis=0)
    corners = np.array([[x, y, z, 1] for x in (minimum[0], maximum[0])
                        for y in (minimum[1], maximum[1]) for z in (minimum[2], maximum[2])])
    world_corners = (matrix @ corners.T).T[:, :3]
    raw_minimum, raw_maximum = world_corners.min(axis=0), world_corners.max(axis=0)
    raw_center = (raw_minimum + raw_maximum) / 2
    # This reproduces Box3.setFromObject(..., precise=false) for this sole mesh.
    raw_radius = float(np.max(raw_maximum - raw_minimum) / 2)
    scale = 2.5 / raw_radius
    normalization_matrix = np.eye(4)
    normalization_matrix[:3, :3] *= scale
    normalization_matrix[:3, 3] = -raw_center * scale
    mesh_to_root = normalization_matrix @ matrix
    root_vertices = (mesh_to_root @ np.column_stack([position, np.ones(len(position))]).T).T[:, :3]
    triangles = position[indices]
    edge1, edge2 = triangles[:, 1] - triangles[:, 0], triangles[:, 2] - triangles[:, 0]
    cross = np.cross(edge1, edge2)
    double_area = np.linalg.norm(cross, axis=1)
    assert np.all(double_area > 1e-10)
    face_plane_radius = np.abs(np.sum(cross * triangles[:, 0], axis=1)) / double_area
    normal_angles = np.degrees(np.arccos(np.clip(np.sum(
        position / radius[:, None] * normals / np.linalg.norm(normals, axis=1)[:, None], axis=1), -1, 1)))

    def raycast_mesh(lat, lon):
        phi, lam = np.radians([lat, lon])
        direction = np.array([np.cos(phi) * np.cos(lam), np.cos(phi) * np.sin(lam), np.sin(phi)])
        origin, ray_direction = direction * 3, -direction
        h = np.cross(ray_direction, edge2)
        determinant = np.sum(edge1 * h, axis=1)
        valid = np.abs(determinant) > 1e-12
        inv = np.divide(1, determinant, out=np.zeros_like(determinant), where=valid)
        relative = origin - triangles[:, 0]
        bary_u = inv * np.sum(relative * h, axis=1)
        q = np.cross(relative, edge1)
        bary_v = inv * np.sum(ray_direction * q, axis=1)
        distance = inv * np.sum(edge2 * q, axis=1)
        valid &= ((bary_u >= -1e-10) & (bary_v >= -1e-10) &
                  (bary_u + bary_v <= 1 + 1e-10) & (distance > 0))
        hit = int(np.argmin(np.where(valid, distance, np.inf)))
        assert valid[hit]
        interpolated = ((1 - bary_u[hit] - bary_v[hit]) * uv[indices[hit, 0]] +
                        bary_u[hit] * uv[indices[hit, 1]] + bary_v[hit] * uv[indices[hit, 2]])
        texture_phi = np.radians(interpolated[1] * 180 - 90)
        delta_lam = np.radians(wrap(interpolated[0] * 360 - 180 - lon))
        angular_error = np.degrees(np.arccos(np.clip(np.sin(phi) * np.sin(texture_phi) +
                                  np.cos(phi) * np.cos(texture_phi) * np.cos(delta_lam), -1, 1)))
        return {"triangle": hit, "input_lat": lat, "input_lon": lon, "uv": interpolated.tolist(),
                "texture_latitude_deg": float(interpolated[1] * 180 - 90),
                "texture_longitude_deg": float(interpolated[0] * 360 - 180),
                "latitude_error_deg": float(interpolated[1] * 180 - 90 - lat),
                "longitude_error_deg": float(wrap(interpolated[0] * 360 - 180 - lon)),
                "geodesic_uv_error_deg": float(angular_error),
                "mesh_surface_radius": float(3 - distance[hit])}

    references = [("hanoi", 21.0285, 105.8542), ("london", 51.5074, -0.1278),
                  ("newyork", 40.7128, -74.006), ("sydney", -33.8688, 151.2093),
                  ("prime_equator", 0, 0)]
    reference_results = []
    for name, lat, lon in references:
        phi, lam = np.radians([lat, lon])
        expected = np.array([np.cos(phi) * np.cos(lam), np.sin(phi), -np.cos(phi) * np.sin(lam)]) * 2.5
        old = np.array([np.cos(phi) * np.sin(lam - np.pi / 2), np.sin(phi),
                        np.cos(phi) * np.cos(lam - np.pi / 2)]) * 2.5
        error = np.degrees(np.arccos(np.clip(np.dot(expected, old) / 2.5**2, -1, 1)))
        reference_results.append({"id": name, "lat": lat, "lon": lon,
                                  "correct_root_ideal_position": expected.tolist(),
                                  "baseline_offset_minus90_geodesic_error_deg": float(error),
                                  "baseline_surface_inverse_longitude": float(wrap(lon + 180)),
                                  "mesh_triangle_raycast": raycast_mesh(lat, lon)})

    samples = [raycast_mesh(lat, lon) for lat in np.linspace(-85, 85, 18)
               for lon in np.linspace(-177.1, 177.9, 36)]

    image_view = document["bufferViews"][document["images"][0]["bufferView"]]
    image_bytes = binary[image_view.get("byteOffset", 0):image_view.get("byteOffset", 0) + image_view["byteLength"]]
    extracted = output / "U67-original-diffuse.jpeg"
    extracted.write_bytes(image_bytes)
    original = Image.open(extracted)
    width, height = original.size
    thumbnail = original.copy()
    thumbnail.thumbnail((2048, 1024))
    thumbnail.save(output / "U67-diagnostic-thumbnail.jpg", quality=95)

    # Pixel picks are the researcher's visual observations of the original coast.
    # Colour thresholds only assisted inspection, never established geography.
    # Reference coordinates are rounded geographic benchmarks, not a survey source.
    manual_landmarks = [
        {"name": "Cape Agulhas", "lat": -34.8333, "lon": 20.0, "picked_pixel": [4551, 1256], "uncertainty_pixels": 6},
        {"name": "Cape Comorin", "lat": 8.08, "lon": 77.55, "picked_pixel": [5859, 2233], "uncertainty_pixels": 6},
        {"name": "Cape St Vincent", "lat": 37.02, "lon": -9.0, "picked_pixel": [3893, 2892], "uncertainty_pixels": 6},
    ]
    for item in manual_landmarks:
        x, y = item["picked_pixel"]
        item["predicted_pixel"] = [(item["lon"] + 180) / 360 * width, (item["lat"] + 90) / 180 * height]
        item["picked_lat"] = y / height * 180 - 90
        item["picked_lon"] = x / width * 360 - 180
        item["lat_error_deg"] = item["picked_lat"] - item["lat"]
        item["lon_error_deg"] = item["picked_lon"] - item["lon"]
        item["interpretation"] = "coarse independent coastline visual evidence; not city/survey/browser verification"
    crop_points = [("Cape Agulhas", -34.8333, 20), ("Cape Horn", -55.98, -67.29),
                   ("Cape York", -10.69, 142.53), ("Dondra / Sri Lanka", 5.92, 80.59),
                   ("Cape Comorin", 8.08, 77.55), ("Cape St Vincent", 37.02, -9)]
    diagnostics = Image.new("RGB", (1500, 1000), "white")
    draw = ImageDraw.Draw(diagnostics)
    for index, (name, lat, lon) in enumerate(crop_points):
        x, y = (lon + 180) / 360 * width, (lat + 90) / 180 * height
        left, top = round(x) - 225, round(y) - 225
        ox, oy = index % 3 * 500, index // 3 * 500 + 40
        diagnostics.paste(original.crop((left, top, left + 450, top + 450)), (ox, oy))
        draw.text((ox + 5, oy - 35), f"{name}: expected x={x:.1f}, y={y:.1f}", fill="black")
        for dx in range(0, 451, 50):
            draw.line([(ox + dx, oy), (ox + dx, oy + 450)], fill="#b0b0b0")
            draw.text((ox + dx + 2, oy + 5), str(left + dx), fill="black", stroke_width=1, stroke_fill="white")
        for dy in range(0, 451, 50):
            draw.line([(ox, oy + dy), (ox + 450, oy + dy)], fill="#b0b0b0")
            draw.text((ox + 2, oy + dy + 15), str(top + dy), fill="black", stroke_width=1, stroke_fill="white")
        draw.line([(ox + 219, oy + 225), (ox + 231, oy + 225)], fill="red", width=2)
        draw.line([(ox + 225, oy + 219), (ox + 225, oy + 231)], fill="red", width=2)
    diagnostics.save(output / "U67-landmark-diagnostic.jpg", quality=96)

    result = {
        "audit": "U67 bounded GLB/georeference research", "audited_at_utc": datetime.now(timezone.utc).isoformat(),
        "scope": "read-only site/asset inspection; scratch artifacts only; no app/Git/deployment change",
        "georeference_status": "unverified",
        "status_reason": "UV/geometry mapping and coarse texture coastlines support proposed transform; no WebGL browser interaction, exact city landmark ground truth, or user acceptance",
        "asset": {"path": str(source), "bytes": len(data), "sha256": digest(data), "glb_version": version,
                  "chunks": chunks, "extras": document["asset"].get("extras"),
                  "mesh_count": 1, "vertex_count": len(position), "triangle_count": len(indices)},
        "raw_glb_json": document,
        "geometry": {"mesh_local_min": minimum.tolist(), "mesh_local_max": maximum.tolist(),
                     "mesh_local_aabb_center": ((minimum + maximum) / 2).tolist(),
                     "vertex_radius": stats(radius), "degenerate_triangles": 0,
                     "face_plane_distance_to_origin": stats(face_plane_radius),
                     "max_vertex_normal_radial_angle_deg": float(normal_angles.max())},
        "transforms": {"node_chain": chain, "mesh_to_scene_matrix_rows": matrix.tolist(),
                       "raw_app_aabb_min": raw_minimum.tolist(), "raw_app_aabb_max": raw_maximum.tolist(),
                       "raw_app_center": raw_center.tolist(), "raw_app_radius": raw_radius,
                       "normalization_scale": scale, "mesh_to_normalized_root_matrix_rows": mesh_to_root.tolist(),
                       "normalized_vertex_radius": stats(np.linalg.norm(root_vertices, axis=1)),
                       "mesh_axis_to_root": {"+X": "+X", "+Y": "-Z", "+Z": "+Y"},
                       "small_residual_tilt_deg": float(np.degrees(math.atan2(1.629206793918314e-5, 100)))},
        "uv_mapping": {"mesh_latitude_formula_deg": "180*v - 90",
                       "mesh_azimuth_formula_deg": "wrap(360*u - 180)",
                       "latitude_max_abs_residual_deg": float(np.abs(uv_latitude_error).max()),
                       "azimuth_nonpole_max_abs_residual_deg": float(np.abs(uv_theta_error[nonpole]).max()),
                       "longitude_undefined_pole_vertices_excluded": int(np.sum(~nonpole)),
                       "shader_image_origin": "upper-left with GLTFLoader texture.flipY=false",
                       "texture_orientation_observed": "south at top; north at bottom; west to east left to right"},
        "texture": {"extracted_path": str(extracted), "bytes": len(image_bytes), "sha256": digest(image_bytes),
                    "width": width, "height": height, "mode": original.mode,
                    "uncompressed_rgb_bytes_without_mips": width * height * 3,
                    "estimated_rgba8_gpu_bytes_with_full_mips": round(width * height * 4 * 4 / 3),
                    "angular_pixel_size_deg": [360 / width, 180 / height],
                    "manual_coastline_landmarks": manual_landmarks,
                    "coarse_visual_tolerance_deg_per_axis": 0.35,
                    "limitations": "rounded landmark coordinates; hand-picked coastline pixels; clouds and composite texture; not a sourced geodetic control-point set"},
        "proposed_mapping": {"root_north": "+Y", "root_equator_greenwich": "+X", "root_equator_90E": "-Z",
                             "mesh_local_formula": "R*(cos(lat)*cos(lon), cos(lat)*sin(lon), sin(lat))",
                             "root_ideal_formula": "R*(cos(lat)*cos(lon), sin(lat), -cos(lat)*sin(lon))",
                             "longitudeOffsetDeg": 90, "longitudeDirection": 1, "northPoleAxis": [0, 1, 0],
                             "earthRadius": 2.5, "overlayHeightRatio": 1.004,
                             "status_to_keep": "unverified",
                             "method": "Root-local shared mapping for grid/pins/navigation/inverse, or explicit mesh-to-root matrix for all paths; apply outer earthRoot.matrixWorld exactly once"},
        "baseline_findings": [
            {"severity": "high", "finding": "Observed baseline generic longitude offset -90 conflicts by 180 degrees with mesh UV + texture; direction +1 is correct",
             "impact": "grid prime-meridian highlighted half, root-local coordinate inverse, navigation; existing mesh-local pins use a different correct formula"},
            {"severity": "low", "finding": "Normalization radius/center are correct to a few millionths of root unit; no 100x radius error",
             "impact": "geoToEarthMeshLocal radius 1.012 becomes about 2.53 after native scale100 and wrapper scale0.025; do not pass canonical2.5 as mesh radius"},
            {"severity": "informational", "finding": "northPoleAxis config is descriptive; current generic math/grid axis hard-code +Y; that is correct for this asset"},
            {"severity": "informational", "finding": "Full native matrices contain residual tilt about 9.33e-6 degrees and normalized center about 1.37e-6 units; ideal root formula is amply sufficient for coarse visual overlays"},
        ],
        "mathematical_checks_not_texture_verification": {
            "method": "Moller-Trumbore ray intersections against actual decoded GLB triangles; interpolate TEXCOORD_0; compare with analytic spherical coordinates",
            "reference_points": reference_results,
            "sample_count": len(samples),
            "sample_max_abs_uv_latitude_error_deg": max(abs(item["latitude_error_deg"]) for item in samples),
            "sample_max_abs_uv_longitude_error_deg": max(abs(item["longitude_error_deg"]) for item in samples),
            "sample_max_geodesic_uv_error_deg": max(item["geodesic_uv_error_deg"] for item in samples),
            "sample_max_longitude_error_case": max(samples, key=lambda item: abs(item["longitude_error_deg"])),
            "note": "Triangle interpolation introduces small UV deviation. Analytic forward/inverse roundtrip is insufficient to establish texture geography or actual browser picking."},
        "materials": {"extension_required": "KHR_materials_pbrSpecularGlossiness",
                      "baseline_compatibility": "custom GLTFLoader plugin assigns original diffuseTexture0 as sRGB MeshStandardMaterial map; roughness1, metalness0; GLTFLoader applies DoubleSide and flipY=false",
                      "approximation": "specularFactor[0,0,0] is not exactly represented by ordinary MeshStandard dielectric specular; no UV/radius/orientation change caused by this approximation",
                      "fallback": "texture0 fallback is correct for this single-texture asset; browser needed to verify real decoding/rendering"},
        "browser_verification": {"performed": False, "reason": "bounded research: no browser install/render fallback; no supported browser used",
                                 "still_needed": ["actual GLB texture render and city landmark placement", "grid/prime meridian and poles", "raycast after arbitrary root rotation", "pins after calibration rebuild", "mobile and desktop WebGL/context loss"]},
        "asset_unchanged_check": digest(source.read_bytes()) == digest(data),
    }
    target = output / "U67-glb-audit.json"
    target.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({"audit": str(target), "glb_sha256": result["asset"]["sha256"],
                      "asset_unchanged": result["asset_unchanged_check"], "proposed_offset": 90,
                      "scale": scale, "root_vertex_radius": result["transforms"]["normalized_vertex_radius"],
                      "manual_landmark_errors": result["texture"]["manual_coastline_landmarks"],
                      "math_sample_max_lat_error_deg": result["mathematical_checks_not_texture_verification"]["sample_max_abs_uv_latitude_error_deg"],
                      "math_sample_max_lon_error_deg": result["mathematical_checks_not_texture_verification"]["sample_max_abs_uv_longitude_error_deg"]}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
