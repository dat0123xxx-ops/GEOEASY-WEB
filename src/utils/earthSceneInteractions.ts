import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Drain OrbitControls' pending drag without moving the current view or changing its settings.
export function clearSceneMomentum(controls: OrbitControls): void {
  const position = controls.object.position.clone(), target = controls.target.clone();
  const damping = controls.enableDamping, autoRotate = controls.autoRotate;
  controls.enableDamping = false;
  controls.autoRotate = false;
  controls.update();
  controls.object.position.copy(position);
  controls.target.copy(target);
  controls.update();
  controls.enableDamping = damping;
  controls.autoRotate = autoRotate;
}

type TapPointer = Pick<PointerEvent, 'pointerId' | 'button' | 'clientX' | 'clientY'>;

export function createSceneTapGesture() {
  const pointers = new Set<number>();
  let down: {id:number; x:number; y:number} | null = null;
  const moved = (event: TapPointer) => down && Math.hypot(event.clientX-down.x,event.clientY-down.y)>6;
  return {
    pointerDown(event: TapPointer) {
      if (event.button !== 0) { down = null; return; }
      pointers.add(event.pointerId);
      down = pointers.size === 1 ? {id:event.pointerId,x:event.clientX,y:event.clientY} : null;
    },
    pointerMove(event: TapPointer) {
      if (down?.id === event.pointerId && moved(event)) down = null;
    },
    pointerUp(event: TapPointer): boolean {
      pointers.delete(event.pointerId);
      const tap = !!down && down.id === event.pointerId && event.button === 0 && pointers.size === 0 && !moved(event);
      down = null;
      return tap;
    },
    pointerCancel(event: Pick<PointerEvent,'pointerId'>) {
      pointers.delete(event.pointerId);
      down = null;
    },
  };
}
