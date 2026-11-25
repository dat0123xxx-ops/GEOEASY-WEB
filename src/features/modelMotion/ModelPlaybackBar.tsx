import React from 'react';
import {Pause,Play} from 'lucide-react';
import './modelMotion.css';
export function ModelPlaybackBar({playing,onToggle,reducedMotion,label,running=playing}:{playing:boolean;onToggle:()=>void;reducedMotion:boolean;label:string;running?:boolean}){
 return <div className="ge-model-playback"><button type="button" className="ge-button ge-button-primary" disabled={reducedMotion} aria-pressed={playing&&!reducedMotion} onClick={onToggle}>{playing&&!reducedMotion?<Pause size={18} aria-hidden="true"/>:<Play size={18} aria-hidden="true"/>}{playing&&!reducedMotion?'Tạm dừng':'Phát tiếp'}</button><div><strong>{label}</strong><span role="status">{reducedMotion?'Giảm chuyển động · Dùng từng bước':playing?(running?'Đang phát':'Tạm ngừng · Khung3D chưa hoạt động hoặc đang ngoài màn hình'):'Đã tạm dừng · Tiếp tục từ vị trí hiện tại'}</span><small>Phím Space khi vùng mô hình có tiêu điểm: phát / tạm dừng.</small></div></div>;
}
