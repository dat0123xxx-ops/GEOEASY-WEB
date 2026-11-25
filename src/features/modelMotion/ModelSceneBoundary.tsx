import React,{Component,type ReactNode} from 'react';

/** A failed renderer or scene chunk must leave the parent controls and 2D data mounted. */
export class ModelSceneBoundary extends Component<{onError:()=>void;children:ReactNode},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return{failed:true};}
 componentDidCatch(){this.props.onError();}
 render(){return this.state.failed?null:this.props.children;}
}
