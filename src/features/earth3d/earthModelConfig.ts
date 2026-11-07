/**
 * Configuration for the official GEOEASY Earth 3D GLB model
 */

export const EARTH_MODEL_CONFIG = {
  // Official Supabase public URL provided for GEOEASY
  modelUrl: '/assets/geoeasy/earth.glb',
  
  // Normalized world units
  canonicalRadius: 2.5,
  
  // Camera settings
  camera: {
    fov: 45,
    near: 0.1,
    far: 1000,
    initialDistance: 6.5,
    minDistance: 3.2, // Prevents camera from clipping into globe surface
    maxDistance: 15.0,
    initialPosition: { x: 0, y: 1.2, z: 6.2 },
  },

  // Lighting - gentle ambient + key directional light to preserve authentic textures
  lighting: {
    ambientColor: 0xffffff,
    ambientIntensity: 0.85,
    directionalColor: 0xffffff,
    directionalIntensity: 1.25,
    directionalPosition: { x: 8, y: 10, z: 12 },
    fillLightColor: 0x90b8f0,
    fillLightIntensity: 0.35,
    fillLightPosition: { x: -8, y: -4, z: -8 }
  },

  // Georeference verification status
  georeference: {
    status: 'unverified' as const,
    notice: 'Tọa độ kinh vĩ tuyến chưa được hiệu chuẩn với hệ trục hình học của file GLB gốc.',
  }
} as const;
