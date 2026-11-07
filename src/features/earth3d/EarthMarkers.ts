/**
 * EarthMarkers: Manages 3D landmark pins and raycast interaction on the globe
 */

import * as THREE from 'three';
import {
  CalibrationConfig,
  LandmarkPoint,
  REFERENCE_LANDMARKS,
  latLonToLocalPosition,
  geoToEarthMeshLocal,
} from './geoCoordinates';

export interface MarkerMeshUserData {
  isLandmark: true;
  landmark: LandmarkPoint;
}

export class EarthMarkers {
  public group: THREE.Group;
  private calibration: CalibrationConfig;
  private landmarks: LandmarkPoint[];
  private earthMesh: THREE.Mesh | null;
  private disposables: (THREE.BufferGeometry | THREE.Material)[] = [];
  public interactiveMeshes: THREE.Mesh[] = [];

  constructor(
    calibration: CalibrationConfig,
    earthMesh: THREE.Mesh | null = null,
    landmarks: LandmarkPoint[] = REFERENCE_LANDMARKS
  ) {
    this.group = new THREE.Group();
    this.group.name = 'GEOEASY_EARTH_MARKERS';
    this.calibration = calibration;
    this.earthMesh = earthMesh;
    this.landmarks = landmarks;

    this.buildMarkers();
  }

  public updateCalibration(newCalibration: CalibrationConfig, earthMesh: THREE.Mesh | null = null) {
    this.calibration = newCalibration;
    if (earthMesh) this.earthMesh = earthMesh;
    this.rebuild();
  }

  public setVisible(visible: boolean) {
    this.group.visible = visible;
  }

  public dispose() {
    this.disposables.forEach((d) => d.dispose());
    this.disposables = [];
    this.interactiveMeshes = [];
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
  }

  private rebuild() {
    this.dispose();
    this.buildMarkers();
  }

  private buildMarkers() {
    // Shared geometries and materials
    const pinHeadGeo = new THREE.SphereGeometry(0.045, 16, 16);
    const pinPoleGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.08, 8);
    this.disposables.push(pinHeadGeo, pinPoleGeo);

    // Distinct materials by type
    const cityMaterial = new THREE.MeshStandardMaterial({
      color: 0x367ec7, // Azure blue
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.3,
      roughness: 0.3,
      metalness: 0.2,
      depthTest: true,
      depthWrite: true,
    });
    const poleMaterial = new THREE.MeshStandardMaterial({
      color: 0x06b6d4, // Cyan
      emissive: 0x0891b2,
      emissiveIntensity: 0.4,
      roughness: 0.2,
      depthTest: true,
      depthWrite: true,
    });
    const anchorMaterial = new THREE.MeshStandardMaterial({
      color: 0x22c55e, // Green
      emissive: 0x15803d,
      emissiveIntensity: 0.4,
      roughness: 0.2,
      depthTest: true,
      depthWrite: true,
    });
    this.disposables.push(cityMaterial, poleMaterial, anchorMaterial);

    this.landmarks.forEach((landmark) => {
      const markerGroup = new THREE.Group();

      if (this.earthMesh) {
        this.earthMesh.updateWorldMatrix(true, false);
        const meshLocalPos = geoToEarthMeshLocal(landmark.lat, landmark.lon, 0.012);
        const worldPos = this.earthMesh.localToWorld(meshLocalPos);
        this.group.worldToLocal(worldPos);
        markerGroup.position.copy(worldPos);
      } else {
        const pos = latLonToLocalPosition(landmark.lat, landmark.lon, this.calibration.earthRadius, this.calibration);
        markerGroup.position.copy(pos);
      }

      // Orient marker along surface normal (pointing outward)
      const normal = markerGroup.position.clone().normalize();
      markerGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

      const mat =
        landmark.type === 'pole'
          ? poleMaterial
          : landmark.type === 'equator_anchor'
          ? anchorMaterial
          : cityMaterial;

      // Pin head sphere
      const headMesh = new THREE.Mesh(pinHeadGeo, mat);
      headMesh.position.set(0, 0.06, 0);

      // Pin stem
      const stemMesh = new THREE.Mesh(pinPoleGeo, mat);
      stemMesh.position.set(0, 0.02, 0);

      // User data for raycasting
      const userData: MarkerMeshUserData = {
        isLandmark: true,
        landmark,
      };
      headMesh.userData = userData;
      stemMesh.userData = userData;

      markerGroup.add(headMesh);
      markerGroup.add(stemMesh);

      this.group.add(markerGroup);
      this.interactiveMeshes.push(headMesh, stemMesh);
    });
  }
}
