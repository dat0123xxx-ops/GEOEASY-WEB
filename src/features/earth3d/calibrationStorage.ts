import { DEFAULT_CALIBRATION_CONFIG,type CalibrationConfig } from './geoCoordinates';

const KEY='geoeasy_globe_calibration_v1';
const MODEL_FRAME='earth-41fc80d85dfd480281f21b74b2de2faa/uv-root-v2';
export function readGlobeCalibration(storage?:Pick<Storage,'getItem'>):CalibrationConfig {
  try {
    const raw=JSON.parse((storage??localStorage).getItem(KEY)??'null');
    if(raw?.frame!==MODEL_FRAME||!Number.isFinite(raw.offset)||raw.offset< -180||raw.offset>180||![1,-1].includes(raw.direction))return {...DEFAULT_CALIBRATION_CONFIG};
    return {...DEFAULT_CALIBRATION_CONFIG,longitudeOffsetDeg:raw.offset,longitudeDirection:raw.direction};
  } catch {return {...DEFAULT_CALIBRATION_CONFIG};}
}
export function writeGlobeCalibration(calibration:CalibrationConfig,storage?:Pick<Storage,'setItem'>) {
  try{(storage??localStorage).setItem(KEY,JSON.stringify({frame:MODEL_FRAME,offset:calibration.longitudeOffsetDeg,direction:calibration.longitudeDirection}));return true;}catch{return false;}
}
