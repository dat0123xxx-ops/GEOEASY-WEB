/**
 * EarthGrid: Renders 3D latitude & longitude coordinate lines on the globe
 *
 * Implements:
 * - Parallels (Vĩ tuyến) every 30° or 15°
 * - Meridians (Kinh tuyến) every 30° or 15°
 * - Special highlighted parallels:
 *   - Equator (Xích đạo: 0°)
 *   - Tropics of Cancer & Capricorn (Chí tuyến Bắc/Nam: ±23.4368°)
 *   - Arctic & Antarctic Circles (Vòng cực Bắc/Nam: ±66.5632°)
 * - Special highlighted meridians:
 *   - Prime Meridian (Kinh tuyến gốc: 0°)
 *   - Antimeridian (Kinh tuyến đối: 180°)
 *
 * Rendered using THREE.LineLoop / THREE.Line with depthTest: true so
 * the back half of lines are naturally occluded by the solid Earth sphere.
 */

import * as THREE from 'three';
import { CalibrationConfig, latLonToLocalPosition } from './geoCoordinates';

export interface GridOptions {
  stepDeg?: 15 | 30;
  showSpecialParallels?: boolean;
  showPrimeMeridian?: boolean;
  showPolarAxis?: boolean;
}

export class EarthGrid {
  public group: THREE.Group;
  private calibration: CalibrationConfig;
  private options: GridOptions;
  private disposables: (THREE.BufferGeometry | THREE.Material)[] = [];

  constructor(calibration: CalibrationConfig, options: GridOptions = {}) {
    this.group = new THREE.Group();
    this.group.name = 'GEOEASY_EARTH_GRID';
    this.calibration = calibration;
    this.options = {
      stepDeg: options.stepDeg ?? calibration.gridStepDeg,
      showSpecialParallels: options.showSpecialParallels ?? true,
      showPrimeMeridian: options.showPrimeMeridian ?? true,
      showPolarAxis: options.showPolarAxis ?? false,
    };

    this.buildGrid();
  }

  public updateCalibration(newCalibration: CalibrationConfig, newOptions?: Partial<GridOptions>) {
    this.calibration = newCalibration;
    if (newOptions) {
      this.options = { ...this.options, ...newOptions };
    }
    this.rebuild();
  }

  public setStepDeg(step: 15 | 30) {
    if (this.options.stepDeg !== step) {
      this.options.stepDeg = step;
      this.rebuild();
    }
  }

  public setVisible(visible: boolean) {
    this.group.visible = visible;
  }

  public dispose() {
    this.disposables.forEach((d) => d.dispose());
    this.disposables = [];
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
  }

  private rebuild() {
    this.dispose();
    this.buildGrid();
  }

  private buildGrid() {
    const r = this.calibration.earthRadius * this.calibration.overlayHeightRatio;
    const step = this.options.stepDeg ?? 30;

    // Standard materials with depthTest enabled and depthWrite false
    const standardLineMaterial = new THREE.LineBasicMaterial({
      color: 0x7ec1ff, // Light sky blue with high contrast against continents & oceans
      transparent: true,
      opacity: 0.65,
      depthTest: true,
      depthWrite: false,
    });
    this.disposables.push(standardLineMaterial);

    const equatorMaterial = new THREE.LineBasicMaterial({
      color: 0x10b981, // Vivid emerald green for Equator (0° latitude)
      transparent: true,
      opacity: 0.98,
      linewidth: 2,
      depthTest: true,
      depthWrite: false,
    });
    this.disposables.push(equatorMaterial);

    const primeMeridianMaterial = new THREE.LineBasicMaterial({
      color: 0xfbbf24, // Vivid golden amber for Greenwich Prime Meridian (0° longitude)
      transparent: true,
      opacity: 0.98,
      linewidth: 2,
      depthTest: true,
      depthWrite: false,
    });
    this.disposables.push(primeMeridianMaterial);

    const tropicMaterial = new THREE.LineDashedMaterial({
      color: 0xf97316, // Radiant orange dashed for Tropics of Cancer & Capricorn (±23.44°)
      transparent: true,
      opacity: 0.85,
      dashSize: 0.09,
      gapSize: 0.04,
      depthTest: true,
      depthWrite: false,
    });
    this.disposables.push(tropicMaterial);

    const polarCircleMaterial = new THREE.LineDashedMaterial({
      color: 0x06b6d4, // Brilliant cyan dashed for Arctic & Antarctic circles (±66.56°)
      transparent: true,
      opacity: 0.85,
      dashSize: 0.09,
      gapSize: 0.04,
      depthTest: true,
      depthWrite: false,
    });
    this.disposables.push(polarCircleMaterial);

    // 1. Build Parallels (Vĩ tuyến: constant latitude)
    // From -90 to +90 by step
    for (let lat = -90 + step; lat < 90; lat += step) {
      const isEquator = lat === 0;
      const mat = isEquator ? equatorMaterial : standardLineMaterial;
      const loop = this.createParallelLoop(lat, r, mat);
      this.group.add(loop);
    }

    // 2. Special Parallels: Tropics and Polar Circles
    if (this.options.showSpecialParallels) {
      // Chí tuyến Bắc (+23.44°) & Chí tuyến Nam (-23.44°)
      const tropicNorth = this.createParallelLoop(23.4368, r, tropicMaterial, true);
      const tropicSouth = this.createParallelLoop(-23.4368, r, tropicMaterial, true);
      this.group.add(tropicNorth);
      this.group.add(tropicSouth);

      // Vòng cực Bắc (+66.56°) & Vòng cực Nam (-66.56°)
      const polarNorth = this.createParallelLoop(66.5632, r, polarCircleMaterial, true);
      const polarSouth = this.createParallelLoop(-66.5632, r, polarCircleMaterial, true);
      this.group.add(polarNorth);
      this.group.add(polarSouth);
    }

    // 3. Build Meridians (Kinh tuyến: constant longitude)
    // From -180 to 180 by step
    for (let lon = -180; lon < 180; lon += step) {
      const isPrime = lon === 0;
      const mat = isPrime ? primeMeridianMaterial : standardLineMaterial;
      const line = this.createMeridianLine(lon, r, mat);
      this.group.add(line);
    }

    // 4. Polar Axis (Optional visual aid in developer calibration mode)
    if (this.options.showPolarAxis) {
      const axisGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, -r * 1.25, 0),
        new THREE.Vector3(0, r * 1.25, 0),
      ]);
      const axisMat = new THREE.LineBasicMaterial({
        color: 0xef4444, // Red for axis
        linewidth: 2,
        depthTest: false,
      });
      this.disposables.push(axisGeo, axisMat);
      const axisLine = new THREE.Line(axisGeo, axisMat);
      this.group.add(axisLine);
    }
  }

  private createParallelLoop(
    latDeg: number,
    radius: number,
    material: THREE.Material,
    isDashed = false
  ): THREE.Line {
    const segments = 180;
    const points: THREE.Vector3[] = [];

    for (let i = 0; i <= segments; i++) {
      const lonDeg = -180 + (i / segments) * 360;
      points.push(latLonToLocalPosition(latDeg, lonDeg, radius, this.calibration));
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    this.disposables.push(geometry);

    const line = new THREE.Line(geometry, material);
    line.renderOrder = 10;
    if (isDashed && 'computeLineDistances' in line) {
      line.computeLineDistances();
    }
    return line;
  }

  private createMeridianLine(
    lonDeg: number,
    radius: number,
    material: THREE.Material
  ): THREE.Line {
    const segments = 90;
    const points: THREE.Vector3[] = [];

    for (let i = 0; i <= segments; i++) {
      const latDeg = -90 + (i / segments) * 180;
      points.push(latLonToLocalPosition(latDeg, lonDeg, radius, this.calibration));
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    this.disposables.push(geometry);

    const line = new THREE.Line(geometry, material);
    line.renderOrder = 10;
    return line;
  }
}
