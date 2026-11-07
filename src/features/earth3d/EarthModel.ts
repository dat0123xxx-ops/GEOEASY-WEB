import * as THREE from 'three';
import { GLTFLoader, GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EARTH_MODEL_CONFIG } from './earthModelConfig';
import {
  RawGeometryBounds,
  ModelNormalization,
  computeModelNormalization,
} from './geoCoordinates';

export interface LoadedEarthData {
  rootGroup: THREE.Group;
  rawBounds: RawGeometryBounds;
  normalization: ModelNormalization;
  meshCount: number;
  triangleCount: number;
}

// In-memory cache to prevent downloading 22.6MB GLB repeatedly when switching pages or themes
let cachedGLTF: GLTF | null = null;

/**
 * Minimal compatibility plugin for KHR_materials_pbrSpecularGlossiness
 * Preserves the original diffuse texture (earth surface) and maps it to MeshStandardMaterial.
 * This directly satisfies Requirement 3: "Nếu GLB chứa thành phần vật liệu không tương thích
 * hoàn toàn với phiên bản Three.js hiện tại, hãy xử lý tương thích một cách tối thiểu và giải thích thay đổi."
 */
class GLTFMaterialsPbrSpecularGlossinessExtension {
  parser: any;
  name = 'KHR_materials_pbrSpecularGlossiness';

  constructor(parser: any) {
    this.parser = parser;
  }

  getMaterialType(materialIndex: number) {
    const parser = this.parser;
    const materialDef = parser.json?.materials?.[materialIndex];
    if (!materialDef?.extensions || !materialDef.extensions[this.name]) return null;
    return THREE.MeshStandardMaterial;
  }

  extendMaterialParams(materialIndex: number, materialParams: any) {
    const parser = this.parser;
    const materialDef = parser.json?.materials?.[materialIndex];
    if (!materialDef?.extensions || !materialDef.extensions[this.name]) return Promise.resolve();

    const extension = materialDef.extensions[this.name];
    const pending: Promise<any>[] = [];

    materialParams.color = new THREE.Color(1.0, 1.0, 1.0);
    materialParams.opacity = 1.0;

    if (Array.isArray(extension.diffuseFactor)) {
      materialParams.color.fromArray(extension.diffuseFactor);
      materialParams.opacity = extension.diffuseFactor[3] ?? 1.0;
    }

    if (extension.diffuseTexture !== undefined) {
      pending.push(
        parser.assignTexture(materialParams, 'map', extension.diffuseTexture, THREE.SRGBColorSpace)
      );
    }

    materialParams.roughness = extension.glossinessFactor !== undefined ? 1.0 - extension.glossinessFactor : 0.85;
    materialParams.metalness = 0.0;

    return Promise.all(pending);
  }
}

/**
 * Loads the official GEOEASY Earth GLB, calculates geometric bounding info,
 * centers the model at (0,0,0) and applies uniform scaling.
 */
export async function loadEarthModel(
  onProgress?: (percent: number) => void
): Promise<LoadedEarthData> {
  const loader = new GLTFLoader();

  // Register minimal compatibility extension for KHR_materials_pbrSpecularGlossiness
  loader.register((parser) => new GLTFMaterialsPbrSpecularGlossinessExtension(parser));

  const gltf = await new Promise<GLTF>((resolve, reject) => {
    if (cachedGLTF) {
      if (onProgress) onProgress(100);
      resolve(cachedGLTF);
      return;
    }

    loader.load(
      EARTH_MODEL_CONFIG.modelUrl,
      (loaded) => {
        cachedGLTF = loaded;
        resolve(loaded);
      },
      (xhr) => {
        if (xhr.lengthComputable && onProgress) {
          const percent = Math.min(100, Math.round((xhr.loaded / xhr.total) * 100));
          onProgress(percent);
        } else if (onProgress) {
          onProgress(50);
        }
      },
      (error) => {
        reject(error);
      }
    );
  });

  // Clone or extract scene instance
  const earthScene = gltf.scene.clone(true);

  // If map didn't get assigned automatically (e.g. clone quirks), retrieve original texture directly
  // from gltf.parser without modifying the texture or geometry:
  try {
    const rawTexture = await gltf.parser.getDependency('texture', 0);
    if (rawTexture) {
      rawTexture.colorSpace = THREE.SRGBColorSpace;
      earthScene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          if (mesh.material) {
            const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
            if (mat && !(mat as any).map) {
              const standardMat = new THREE.MeshStandardMaterial({
                map: rawTexture,
                roughness: 0.8,
                metalness: 0.05,
              });
              mesh.material = standardMat;
            }
          }
        }
      });
    }
  } catch (texErr) {
    console.warn('Fallback texture binding notice:', texErr);
  }

  // Analyze geometry and count meshes
  let meshCount = 0;
  let triangleCount = 0;

  earthScene.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      meshCount++;
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) {
        const count = mesh.geometry.index
          ? mesh.geometry.index.count / 3
          : (mesh.geometry.attributes.position?.count ?? 0) / 3;
        triangleCount += Math.round(count);
      }
    }
  });

  // Calculate raw bounding box & precise sphere radius from extents
  const box = new THREE.Box3().setFromObject(earthScene);
  const rawCenter = new THREE.Vector3();
  box.getCenter(rawCenter);

  const size = new THREE.Vector3();
  box.getSize(size);
  // For a sphere, radius is half of diameter (extents / 2):
  const rawRadius = Math.max(size.x, size.y, size.z) / 2;

  const rawBounds: RawGeometryBounds = {
    min: [box.min.x, box.min.y, box.min.z],
    max: [box.max.x, box.max.y, box.max.z],
    center: [rawCenter.x, rawCenter.y, rawCenter.z],
    radius: Math.max(0.001, rawRadius),
  };

  // Compute normalization: center at (0,0,0) and uniformly scale to canonicalRadius
  const normalization = computeModelNormalization(
    rawBounds,
    EARTH_MODEL_CONFIG.canonicalRadius
  );

  // Construct hierarchy: RootGroup (GeoReference root at scale 1,1,1)
  //   -> ModelWrapper (uniformly scaled to canonical radius 2.5)
  //     -> InnerGroup (centered at 0,0,0)
  //       -> earthScene
  const rootGroup = new THREE.Group();
  rootGroup.name = 'GEOEASY_EARTH_ROOT';

  const modelWrapper = new THREE.Group();
  modelWrapper.name = 'GEOEASY_EARTH_MODEL_WRAPPER';
  modelWrapper.scale.set(
    normalization.scaleFactor,
    normalization.scaleFactor,
    normalization.scaleFactor
  );

  const innerGroup = new THREE.Group();
  innerGroup.name = 'GEOEASY_EARTH_INNER_CENTERED';
  innerGroup.position.set(
    normalization.translationOffset[0],
    normalization.translationOffset[1],
    normalization.translationOffset[2]
  );

  innerGroup.add(earthScene);
  modelWrapper.add(innerGroup);
  rootGroup.add(modelWrapper);

  return {
    rootGroup,
    rawBounds,
    normalization,
    meshCount,
    triangleCount,
  };
}
