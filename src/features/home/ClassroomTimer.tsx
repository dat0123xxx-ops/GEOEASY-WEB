import React,{useEffect,useRef,useState} from 'react';
import {Timer,Play,Pause,RotateCcw,Maximize,Minimize} from 'lucide-react';
import {CLASSROOM_TIMER_KEY,newClassroomTimer,timerMinutes,timerRemaining,runClassroomTimer,pauseClassroomTimer,formatClassroomTime,restoreClassroomTimer} from '../../utils/classroomTimer';

export function ClassroomTimer(){
  const [clock,setClock]=useState(()=>{try{return restoreClassroomTimer(localStorage.getItem(CLASSROOM_TIMER_KEY),Date.now());}catch{return newClassroomTimer();}});
  const [draft,setDraft]=useState(String(clock.minutes));
  const [now,setNow]=useState(Date.now);
  const [storageFailed,setStorageFailed]=useState(false);
  const [fullscreen,setFullscreen]=useState(false),[fullscreenPending,setFullscreenPending]=useState(false),[fullscreenError,setFullscreenError]=useState('');
  const panel=useRef<HTMLElement>(null);
  const remaining=timerRemaining(clock,now);
  const phase=clock.phase==='running'&&remaining===0?'finished':clock.phase;
  const editable=phase==='ready'||phase==='finished';
  const validMinutes=timerMinutes(draft);

  useEffect(()=>{
    try{localStorage.setItem(CLASSROOM_TIMER_KEY,JSON.stringify({version:1,...clock}));setStorageFailed(false);}catch{setStorageFailed(true);}
  },[clock]);
  useEffect(()=>{
    if(clock.phase!=='running')return;
    const update=()=>setNow(Date.now());
    update();
    const interval=window.setInterval(update,250);
    window.addEventListener('focus',update);document.addEventListener('visibilitychange',update);
    return()=>{window.clearInterval(interval);window.removeEventListener('focus',update);document.removeEventListener('visibilitychange',update);};
  },[clock.phase]);
  useEffect(()=>{
    if(clock.phase==='running'&&remaining===0)setClock(s=>s.phase==='running'&&timerRemaining(s,Date.now())===0?{...s,remainingMs:0,deadline:null,phase:'finished'}:s);
  },[clock.phase,remaining]);
  useEffect(()=>{
    const changed=()=>setFullscreen(document.fullscreenElement===panel.current);
    document.addEventListener('fullscreenchange',changed);
    return()=>document.removeEventListener('fullscreenchange',changed);
  },[]);

  const choose=(value:string)=>{setDraft(value);const minutes=timerMinutes(value);if(minutes!==null)setClock(newClassroomTimer(minutes));};
  const start=()=>{const time=Date.now();setNow(time);setClock(s=>runClassroomTimer(s,time));};
  const pause=()=>{const time=Date.now();setNow(time);setClock(s=>pauseClassroomTimer(s,time));};
  const reset=()=>{setClock(newClassroomTimer(clock.minutes));setDraft(String(clock.minutes));setNow(Date.now());};
  const toggleFullscreen=async()=>{
    setFullscreenError('');setFullscreenPending(true);
    try{
      if(document.fullscreenElement===panel.current)await document.exitFullscreen();
      else if(panel.current?.requestFullscreen)await panel.current.requestFullscreen();
      else setFullscreenError('Trình duyệt này chưa hỗ trợ toàn màn hình. Đồng hồ vẫn hoạt động trong trang.');
    }catch{setFullscreenError('Chưa mở được toàn màn hình. Bạn vẫn có thể dùng đồng hồ trong trang.');}
    finally{setFullscreenPending(false);}
  };
  const status=phase==='finished'?'Hết giờ':phase==='paused'?'Đã tạm dừng':phase==='running'?(remaining<=60_000?'Còn không quá 1 phút':'Đang đếm ngược'):'Sẵn sàng bắt đầu';

  return <section ref={panel} id="dong-ho-kiem-tra" className="ge-mono-section ge-teacher-timer" aria-labelledby="classroom-timer-title" data-phase={phase}>
    <div className="ge-timer-header"><div><p className="ge-timer-kicker"><Timer size={18} aria-hidden="true"/>Dành cho giáo viên</p><h2 id="classroom-timer-title" className="ge-chip-label">Đồng hồ kiểm tra</h2><p>Đặt thời lượng từ 5–180 phút cho buổi kiểm tra của lớp.</p></div>
      <button type="button" className="ge-button ge-button-quiet" disabled={fullscreenPending} onClick={toggleFullscreen}>{fullscreen?<Minimize size={18} aria-hidden="true"/>:<Maximize size={18} aria-hidden="true"/>}{fullscreen?'Thu nhỏ':'Toàn màn hình'}</button>
    </div>
    <div className="ge-timer-grid">
      <div className="ge-timer-settings"><label htmlFor="classroom-timer-minutes">Thời lượng kiểm tra (phút)</label><input id="classroom-timer-minutes" type="number" inputMode="numeric" min={5} max={180} step={1} value={draft} disabled={!editable} aria-invalid={validMinutes===null} aria-describedby="classroom-timer-help" onChange={event=>choose(event.target.value)}/>
        <p id="classroom-timer-help">{validMinutes===null?'Nhập số nguyên từ 5 đến 180 phút.':editable?'Nhập số phút hoặc chọn nhanh bên dưới.':'Đặt lại đồng hồ để đổi thời lượng.'}</p>
        <div className="ge-timer-presets" role="group" aria-label="Chọn nhanh thời lượng">{[15,45,60,90].map(minutes=><button type="button" key={minutes} disabled={!editable} aria-pressed={validMinutes===minutes} onClick={()=>choose(String(minutes))}>{minutes} phút</button>)}</div>
        <p className="ge-timer-note">Đồng hồ chạy độc lập, vẫn tính thời gian khi bạn chuyển tab.</p>
      </div>
      <div className="ge-timer-display"><div className="ge-timer-readout" role="timer" aria-live="off" aria-label="Thời gian còn lại">{formatClassroomTime(remaining)}</div><p className="ge-timer-units" aria-hidden="true">Giờ : Phút : Giây</p><p className="ge-timer-status" role="status">{status}</p>
        <div className="ge-timer-actions">{phase==='running'?<button type="button" className="ge-button ge-button-primary" onClick={pause}><Pause size={18} aria-hidden="true"/>Tạm dừng</button>:<button type="button" className="ge-button ge-button-primary" disabled={validMinutes===null||phase==='finished'} onClick={start}><Play size={18} aria-hidden="true"/>{phase==='paused'?'Tiếp tục':'Bắt đầu'}</button>}
          <button type="button" className="ge-button ge-button-quiet" onClick={reset}><RotateCcw size={18} aria-hidden="true"/>Đặt lại</button>
        </div>
      </div>
    </div>
    {fullscreenError&&<p className="ge-timer-notice" role="status">{fullscreenError}</p>}
    {storageFailed&&<p className="ge-timer-notice" role="status">Trình duyệt chưa lưu được đồng hồ. Bạn vẫn dùng được trong trang này; tải lại hoặc rời trang có thể mất lượt đang chạy.</p>}
  </section>;
}
