import React,{useId} from 'react';
import {Pause,Play} from 'lucide-react';
import './modelMotion.css';
export function ModelPlaybackBar({playing,onToggle,reducedMotion,label,running=playing,available=true,unavailableMessage}:{playing:boolean;onToggle:()=>void;reducedMotion:boolean;label:string;running?:boolean;available?:boolean;unavailableMessage?:string}){
 const id=useId(),active=playing&&!reducedMotion&&available;
 const status=!available?(unavailableMessage??'3D chưa sẵn sàng · Có thể đọc nội dung thay thế hoặc thử mở lại mô hình.'):reducedMotion?'Giảm chuyển động · Quan sát tĩnh bằng các nút điều khiển.':playing?(running?'Đang phát':'Tạm ngừng · Mô hình đang ngoài màn hình hoặc tab đang ẩn.'):'Đã tạm dừng · Tiếp tục từ vị trí hiện tại';
 return <div className="ge-model-playback"><button type="button" className="ge-button ge-button-primary" disabled={reducedMotion||!available} aria-pressed={active} aria-describedby={`${id}-status ${id}-hint`} aria-keyshortcuts="Space" onClick={onToggle}>{active?<Pause size={18} aria-hidden="true"/>:<Play size={18} aria-hidden="true"/>}{active?'Tạm dừng':'Phát tiếp'}</button><div><strong>{label}</strong><span id={`${id}-status`} role="status">{status}</span><small id={`${id}-hint`}>{reducedMotion?'Có thể dùng nút xoay, thu/phóng hoặc từng bước nếu mô hình hỗ trợ.':'Phím Space khi vùng mô hình có tiêu điểm: phát / tạm dừng.'}</small></div></div>;
}
