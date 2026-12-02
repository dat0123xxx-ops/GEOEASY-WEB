import React,{Component,lazy,Suspense,type ReactNode} from 'react';
const Companion=lazy(()=>import('./RoamingMascot').then(module=>({default:module.RoamingMascot})));
class MascotBoundary extends Component<{children:ReactNode},{failed:boolean}>{
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed?null:this.props.children;}
}
/** A failed optional companion must never take the lesson or saved work down with it. */
export function MascotDock(){return <MascotBoundary><Suspense fallback={null}><Companion/></Suspense></MascotBoundary>;}
