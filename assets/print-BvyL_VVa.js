import{$ as e,$t as t,At as n,Bt as r,Ct as i,Dt as a,Ft as o,Gt as s,It as c,J as l,Kt as u,Lt as d,Mt as f,Nt as p,Ot as m,Pt as h,Q as g,Qt as _,Rt as v,Ut as y,Vt as b,Wt as x,X as S,Xt as C,Y as w,Yt as T,_ as E,_n as D,an as O,at as ee,cn as te,ct as ne,dn as k,en as re,fn as A,gn as ie,gt as ae,h as oe,hn as j,ht as se,in as ce,it as le,jt as M,kt as N,ln as ue,lt as de,mn as P,mt as fe,nn as pe,nt as me,ot as he,pn as ge,q as _e,qt as ve,r as ye,rn as be,rt as xe,sn as F,st as Se,tt as I,ut as Ce,w as we,wt as Te,x as Ee,yt as De,zt as Oe}from"./printData-y2FKeENh.js";var ke={type:`change`},Ae={type:`start`},je={type:`end`},Me=new u,Ne=new Oe,Pe=Math.cos(70*m.DEG2RAD),L=new j,R=2*Math.PI,z={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},B=1e-6,Fe=class extends le{constructor(e,t=null){super(e,t),this.state=z.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:a.ROTATE,MIDDLE:a.DOLLY,RIGHT:a.PAN},this.touches={ONE:F.ROTATE,TWO:F.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new y,this._lastTargetPosition=new j,this._quat=new y().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new be,this._sphericalDelta=new be,this._scale=1,this._panOffset=new j,this._rotateStart=new P,this._rotateEnd=new P,this._rotateDelta=new P,this._panStart=new P,this._panEnd=new P,this._panDelta=new P,this._dollyStart=new P,this._dollyEnd=new P,this._dollyDelta=new P,this._dollyDirection=new j,this._mouse=new P,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Le.bind(this),this._onPointerDown=Ie.bind(this),this._onPointerUp=Re.bind(this),this._onContextMenu=Ge.bind(this),this._onMouseWheel=Ve.bind(this),this._onKeyDown=He.bind(this),this._onTouchStart=Ue.bind(this),this._onTouchMove=We.bind(this),this._onMouseDown=ze.bind(this),this._onMouseMove=Be.bind(this),this._interceptControlDown=Ke.bind(this),this._interceptControlUp=qe.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=z.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ke),this.update(),this.state=z.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;L.copy(t).sub(this.target),L.applyQuaternion(this._quat),this._spherical.setFromVector3(L),this.autoRotate&&this.state===z.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=R:n>Math.PI&&(n-=R),r<-Math.PI?r+=R:r>Math.PI&&(r-=R),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(L.setFromSpherical(this._spherical),L.applyQuaternion(this._quatInverse),t.copy(this.target).add(L),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=L.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new j(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new j(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=L.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Me.origin.copy(this.object.position),Me.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Me.direction))<Pe?this.object.lookAt(this.target):(Ne.setFromNormalAndCoplanarPoint(this.object.up,this.target),Me.intersectPlane(Ne,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>B||8*(1-this._lastQuaternion.dot(this.object.quaternion))>B||this._lastTargetPosition.distanceToSquared(this.target)>B?(this.dispatchEvent(ke),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?R/60/60*this.autoRotateSpeed:R/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){L.setFromMatrixColumn(t,0),L.multiplyScalar(-e),this._panOffset.add(L)}_panUp(e,t){this.screenSpacePanning===!0?L.setFromMatrixColumn(t,1):(L.setFromMatrixColumn(t,0),L.crossVectors(this.object.up,L)),L.multiplyScalar(e),this._panOffset.add(L)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;L.copy(r).sub(this.target);let i=L.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(R*this._rotateDelta.x/t.clientHeight),this._rotateUp(R*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(R*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-R*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(R*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-R*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(R*this._rotateDelta.x/t.clientHeight),this._rotateUp(R*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new P,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ie(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Le(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Re(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(je),this.state=z.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function ze(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case a.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=z.DOLLY;break;case a.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=z.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=z.ROTATE}break;case a.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=z.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=z.PAN}break;default:this.state=z.NONE}this.state!==z.NONE&&this.dispatchEvent(Ae)}function Be(e){switch(this.state){case z.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case z.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case z.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Ve(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===z.NONE&&(e.preventDefault(),this.dispatchEvent(Ae),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(je))}function He(e){this.enabled!==!1&&this._handleKeyDown(e)}function Ue(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case F.ROTATE:if(this.enableRotate===!1){this.state=z.NONE;break}this._handleTouchStartRotate(e),this.state=z.TOUCH_ROTATE;break;case F.PAN:if(this.enablePan===!1){this.state=z.NONE;break}this._handleTouchStartPan(e),this.state=z.TOUCH_PAN;break;default:this.state=z.NONE}break;case 2:switch(this.touches.TWO){case F.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=z.TOUCH_DOLLY_PAN;break;case F.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=z.TOUCH_DOLLY_ROTATE;break;default:this.state=z.NONE}break;default:this.state=z.NONE}this.state!==z.NONE&&this.dispatchEvent(Ae)}function We(e){switch(this._trackPointer(e),this.state){case z.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case z.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case z.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case z.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=z.NONE}}function Ge(e){this.enabled!==!1&&e.preventDefault()}function Ke(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function qe(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var Je=class extends _{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new S;e.deleteAttribute(`uv`);let t=new h({side:1}),r=new h,i=new b(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let a=new n(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let o=new De(e,r,6),s=new c;s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),s.updateMatrix(),o.setMatrixAt(0,s.matrix),s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),s.updateMatrix(),o.setMatrixAt(1,s.matrix),s.position.set(6.167,.857,7.803),s.rotation.set(0,.561,0),s.scale.set(3.927,6.285,3.687),s.updateMatrix(),o.setMatrixAt(2,s.matrix),s.position.set(-2.017,.018,6.124),s.rotation.set(0,.333,0),s.scale.set(2.002,4.566,2.064),s.updateMatrix(),o.setMatrixAt(3,s.matrix),s.position.set(2.291,-.756,-2.621),s.rotation.set(0,-.286,0),s.scale.set(1.546,1.552,1.496),s.updateMatrix(),o.setMatrixAt(4,s.matrix),s.position.set(-2.193,-.369,-5.547),s.rotation.set(0,.516,0),s.scale.set(3.875,3.487,2.986),s.updateMatrix(),o.setMatrixAt(5,s.matrix),this.add(o);let l=new n(e,Ye(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let u=new n(e,Ye(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let d=new n(e,Ye(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let f=new n(e,Ye(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let p=new n(e,Ye(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new n(e,Ye(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ye(e){return new f({color:0,emissive:16777215,emissiveIntensity:e})}var Xe={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Ze=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Qe=new d(-1,1,1,-1,0,1),$e=new class extends g{constructor(){super(),this.setAttribute(`position`,new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Ce([0,2,0,0,2,0],2))}},et=class{constructor(e){this._mesh=new n($e,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Qe)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},tt=class extends Ze{constructor(e,n=`tDiffuse`){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=k.clone(e.uniforms),this.material=new t({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new et(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},nt=class extends Ze{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},rt=class extends Ze{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},it=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new P);this._width=n.width,this._height=n.height,t=new D(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:se}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tt(Xe),this.copyPass.material.blending=0,this.timer=new ue}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}nt!==void 0&&(r instanceof nt?n=!0:r instanceof rt&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new P);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},at=class extends Ze{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new I}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},ot={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new P},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new N},cameraProjectionMatrixInverse:{value:new N},cameraWorldMatrix:{value:new N},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new j(-1,-1,-1)},sceneBoxMax:{value:new j(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},st={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},ct={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function lt(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=ut(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new j(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new ee(i,t,t);return a.wrapS=T,a.wrapT=T,a.needsUpdate=!0,a}function ut(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var dt={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:ft(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new P},cameraProjectionMatrixInverse:{value:new N},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function ft(e,t,n){let r=pt(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function pt(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new j(Math.cos(a),Math.sin(a),o))}return r}var mt=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,ee=_-C+2*d,te=v-w+2*d,ne=g-1+3*d,k=_-1+3*d,re=v-1+3*d,A=c&255,ie=l&255,ae=u&255,oe=this.perm[A+this.perm[ie+this.perm[ae]]]%12,j=this.perm[A+y+this.perm[ie+b+this.perm[ae+x]]]%12,se=this.perm[A+S+this.perm[ie+C+this.perm[ae+w]]]%12,ce=this.perm[A+1+this.perm[ie+1+this.perm[ae+1]]]%12,le=.6-g*g-_*_-v*v;le<0?r=0:(le*=le,r=le*le*this._dot3(this.grad3[oe],g,_,v));let M=.6-T*T-E*E-D*D;M<0?i=0:(M*=M,i=M*M*this._dot3(this.grad3[j],T,E,D));let N=.6-O*O-ee*ee-te*te;N<0?a=0:(N*=N,a=N*N*this._dot3(this.grad3[se],O,ee,te));let ue=.6-ne*ne-k*k-re*re;return ue<0?o=0:(ue*=ue,o=ue*ue*this._dot3(this.grad3[ce],ne,k,re)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,ee=w>E?16:0,te=T>E?8:0,ne=w>D?4:0,k=T>D?2:0,re=+(E>D),A=O+ee+te+ne+k+re,ie=+(a[A][0]>=3),ae=+(a[A][1]>=3),oe=+(a[A][2]>=3),j=+(a[A][3]>=3),se=+(a[A][0]>=2),ce=+(a[A][1]>=2),le=+(a[A][2]>=2),M=+(a[A][3]>=2),N=+(a[A][0]>=1),ue=+(a[A][1]>=1),de=+(a[A][2]>=1),P=+(a[A][3]>=1),fe=w-ie+c,pe=T-ae+c,me=E-oe+c,he=D-j+c,ge=w-se+2*c,_e=T-ce+2*c,ve=E-le+2*c,ye=D-M+2*c,be=w-N+3*c,xe=T-ue+3*c,F=E-de+3*c,Se=D-P+3*c,I=w-1+4*c,Ce=T-1+4*c,we=E-1+4*c,Te=D-1+4*c,Ee=h&255,De=g&255,Oe=_&255,ke=v&255,Ae=o[Ee+o[De+o[Oe+o[ke]]]]%32,je=o[Ee+ie+o[De+ae+o[Oe+oe+o[ke+j]]]]%32,Me=o[Ee+se+o[De+ce+o[Oe+le+o[ke+M]]]]%32,Ne=o[Ee+N+o[De+ue+o[Oe+de+o[ke+P]]]]%32,Pe=o[Ee+1+o[De+1+o[Oe+1+o[ke+1]]]]%32,L=.6-w*w-T*T-E*E-D*D;L<0?l=0:(L*=L,l=L*L*this._dot4(i[Ae],w,T,E,D));let R=.6-fe*fe-pe*pe-me*me-he*he;R<0?u=0:(R*=R,u=R*R*this._dot4(i[je],fe,pe,me,he));let z=.6-ge*ge-_e*_e-ve*ve-ye*ye;z<0?d=0:(z*=z,d=z*z*this._dot4(i[Me],ge,_e,ve,ye));let B=.6-be*be-xe*xe-F*F-Se*Se;B<0?f=0:(B*=B,f=B*B*this._dot4(i[Ne],be,xe,F,Se));let Fe=.6-I*I-Ce*Ce-we*we-Te*Te;return Fe<0?p=0:(Fe*=Fe,p=Fe*Fe*this._dot4(i[Pe],I,Ce,we,Te)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},ht=class e extends Ze{constructor(e,n,r=512,i=512,a,o,s){super(),this.width=r,this.height=i,this.clear=!0,this.camera=n,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=lt(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new D(this.width,this.height,{type:se,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new t({defines:Object.assign({},ot.defines),uniforms:k.clone(ot.uniforms),vertexShader:ot.vertexShader,fragmentShader:ot.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new p,this.normalMaterial.blending=0,this.pdMaterial=new t({defines:Object.assign({},dt.defines),uniforms:k.clone(dt.uniforms),vertexShader:dt.vertexShader,fragmentShader:dt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new t({defines:Object.assign({},st.defines),uniforms:k.clone(st.uniforms),vertexShader:st.vertexShader,fragmentShader:st.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new t({uniforms:k.clone(Xe.uniforms),vertexShader:Xe.vertexShader,fragmentShader:Xe.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new t({uniforms:k.clone(ct.uniforms),vertexShader:ct.vertexShader,fragmentShader:ct.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new et(null),this._originalClearColor=new I,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),s!==void 0&&this.updatePdMaterial(s)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new Se;e.format=he,e.type=ge,this.normalRenderTarget=new D(this.width,this.height,{minFilter:o,magFilter:o,type:se,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ft(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new mt,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new ee(r,e,e,x,A);return i.wrapS=T,i.wrapT=T,i.needsUpdate=!0,i}};ht.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var gt={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},_t=class extends Ze{constructor(){super(),this.isOutputPass=!0,this.uniforms=k.clone(gt.uniforms),this.material=new s({name:gt.name,uniforms:this.uniforms,vertexShader:gt.vertexShader,fragmentShader:gt.fragmentShader}),this._fsQuad=new et(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},me.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},vt=`sle.printview.printed.v1.`,yt=`karlsberg-2300`,bt={east:{axis:0,sign:1},north:{axis:2,sign:-1},up:{axis:1,sign:1},origin:`lower-left`},V=e=>typeof e==`object`&&!!e&&!Array.isArray(e),H=e=>typeof e==`number`&&Number.isFinite(e),U=e=>typeof e==`string`,W=e=>H(e)?e:null,xt=e=>H(e)&&Number.isInteger(e)&&e>=0&&e<1e3;function St(e){let t=``,n=Math.max(0,Math.floor(e));do t=String.fromCharCode(65+n%26)+t,n=Math.floor(n/26)-1;while(n>=0);return t}function Ct(e,t){return`${St(e)}${t+1}`}function wt(e){let t=/^([A-Z]{1,2})(\d{1,3})$/.exec(e.trim().toUpperCase());if(!t)return null;let n=0;for(let e of t[1])n=n*26+(e.charCodeAt(0)-64);let r=Number(t[2])-1;return r>=0?{col:n-1,row:r}:null}function Tt(e,t,n){let r=Array.from({length:n},()=>Array.from({length:t},()=>null));for(let i of e)i.row<n&&i.col<t&&(r[i.row][i.col]=i);return r}var Et={east:[`east`,1],west:[`east`,-1],x:[`east`,1],e:[`east`,1],ost:[`east`,1],north:[`north`,1],south:[`north`,-1],y:[`north`,1],n:[`north`,1],nord:[`north`,1],süd:[`north`,-1],sued:[`north`,-1],up:[`up`,1],down:[`up`,-1],z:[`up`,1],height:[`up`,1],oben:[`up`,1]},Dt={x:0,y:1,z:2};function Ot(e){return/^[-−–]/.test(e.trim())?-1:1}function kt(e){return e.trim().replace(/^[+\-−–]\s*/,``).toLowerCase()}function At(e,t){let{east:n,north:r,up:i}=e;return!n||!r||!i||new Set([n.axis,r.axis,i.axis]).size!==3?null:{east:n,north:r,up:i,origin:t}}function jt(e){return U(e)&&/cent(er|re)|mitte/i.test(e)&&!/lower|unten|corner|ecke/i.test(e)?`center`:`lower-left`}function Mt(e){if(e==null)return{map:bt,warning:null};if(V(e)){let t=V(e.gltf)?e.gltf:V(e.axes)?e.axes:e,n=jt(e.origin??t.origin),r=Object.keys(t).map(e=>e.toLowerCase()),i=Object.entries(t).filter(([e])=>/^(gltf[_ ]?)?[xyz]$/i.test(e));if(i.length===3){let e={};for(let[t,n]of i){if(!U(n))continue;let r=Et[kt(n).split(/[\s(]/)[0]];r&&(e[r[0]]={axis:Dt[t.slice(-1).toLowerCase()],sign:Ot(n)*r[1]})}let t=At(e,n);if(t)return{map:t,warning:null}}else if(r.includes(`east`)&&r.includes(`north`)&&r.includes(`up`)){let e={};for(let n of[`east`,`north`,`up`]){let r=t[n];if(!U(r))continue;let i=Dt[kt(r).replace(/^gltf[_ ]?/,``)[0]??``];i!==void 0&&(e[n]={axis:i,sign:Ot(r)})}let r=At(e,n);if(r)return{map:r,warning:null}}for(let t of[`gltf`,`axes`,`mapping`,`description`,`note`]){let n=e[t];if(!U(n))continue;let r=Nt(n,V(e)&&U(e.origin)?e.origin:n);if(r)return{map:r,warning:null}}return{map:{...bt,origin:n},warning:`previewFrame: unbekannte Achsangabe – glTF-Standard (X=Ost, Y=oben, Z=−Nord) angenommen`}}if(U(e)){let t=Nt(e,e);return t?{map:t,warning:null}:{map:{...bt,origin:jt(e)},warning:null}}return{map:bt,warning:`previewFrame: unbekanntes Format – glTF-Standard angenommen`}}function Nt(e,t){let n={};for(let t of e.matchAll(/(?:^|[^\w])([xyz])\s*(?:=|:|→|->|\bis\b)\s*([+\-−–]?)\s*(east|west|north|south|up|down|ost|nord|süd|sued|oben|[xyz])(?![\w])/gi)){let e=Et[t[3].toLowerCase()],r=Dt[t[1].toLowerCase()];e&&!(r in Object.fromEntries(Object.values(n).map(e=>[e.axis,1])))&&(n[e[0]]??={axis:r,sign:(t[2]?-1:1)*e[1]})}return At(n,jt(t))}function Pt(e,t){let n=[[`east`,1],[`up`,1],[`north`,-1]],r=Array(16).fill(0);return n.forEach(([t,n],i)=>{let a=e[t];r[a.axis*4+i]=a.sign*n}),r[15]=1,e.origin===`center`&&(r[12]=t/2,r[14]=-t/2),r}function Ft(e,t,n){let r=n*.1,i=(e,t,i)=>{let a=(e+t)/2,o=i+n/2;return Math.abs(a-o)<=r?0:Math.abs(a-(o-n/2))<=r?n/2:o-a};return{x:i(e.x,t.x,0),z:i(e.z,t.z,-n)}}var It=/^[\w.\-]{1,64}$/;function Lt(e,t,n){if(!Array.isArray(e))return[];let r=[];return e.forEach((e,i)=>{if(!V(e)||!H(e.x_mm)||!H(e.y_mm)||e.x_mm<-1||e.y_mm<-1||e.x_mm>n+1||e.y_mm>n+1)return;let a=U(e.name_de)&&e.name_de.trim()?e.name_de.trim():U(e.name)&&e.name.trim()?e.name.trim():`Gebäude ${i+1}`;r.push({id:U(e.id)||H(e.id)?String(e.id):`${t}#${i}`,name_de:a,x_mm:e.x_mm,y_mm:e.y_mm,tileId:t})}),r}function Rt(e){if(!V(e))return null;let t={time_h:W(e.time_h),filament_g:W(e.filament_g),layers:W(e.layers),keys:W(e.keys)};return t.time_h===null&&t.filament_g===null&&t.layers===null&&t.keys===null?null:t}function zt(e){return H(e)?e:V(e)?W(e.recommended)??W(e.typical)??null:null}function Bt(e){return Array.isArray(e)&&e.length===4&&e.every(H)&&e[2]>e[0]&&e[3]>e[1]?[e[0],e[1],e[2],e[3]]:null}function Vt(e){if(!V(e)||e.format!==`sle-print3d-v1`)throw Error(`format is not ${ye}`);let t=e.series;if(!V(t))throw Error(`missing series`);let n=U(t.key)&&/^[\w.-]{1,64}$/.test(t.key)?t.key:null;if(!n)throw Error(`bad series.key`);let r=H(t.tile_mm)&&t.tile_mm>0?t.tile_mm:null;if(!r)throw Error(`bad series.tile_mm`);let i=H(t.tile_m)&&t.tile_m>0?t.tile_m:null,a=[],o=[],s=new Set;for(let t of Array.isArray(e.tiles)?e.tiles:[]){if(!V(t)||!U(t.id)||!It.test(t.id)){a.push(`${n}: Kachel ohne gültige id – übersprungen`);continue}if(s.has(t.id)){a.push(`${n}: Kachel ${t.id} doppelt – übersprungen`);continue}s.add(t.id);let e=xt(t.col)?t.col:null,r=xt(t.row)?t.row:null;if((e===null||r===null)&&U(t.label)){let n=wt(t.label);n&&(e??=n.col,r??=n.row)}o.push({t,id:t.id,bbox:Bt(t.bboxUTM),col:e,row:r})}let c=o.filter(e=>e.col===null||e.row===null);if(c.length){let e=o.filter(e=>e.bbox),t=i??(e[0]?e[0].bbox[2]-e[0].bbox[0]:0),n=Math.min(...e.map(e=>e.bbox[0])),r=Math.max(...e.map(e=>e.bbox[3]));for(let e of c)e.bbox&&t>0&&(e.col??=Math.round((e.bbox[0]-n)/t),e.row??=Math.round((r-e.bbox[3])/t))}let l=[],u=new Set;for(let e of o){if(e.col===null||e.row===null){a.push(`${n}: ${e.id} ohne Position (col/row, label oder bboxUTM) – übersprungen`);continue}let i=`${e.col},${e.row}`;if(u.has(i)){a.push(`${n}: ${e.id} auf belegter Position ${Ct(e.col,e.row)} – übersprungen`);continue}u.add(i);let o=e.t,s=V(o.files)?o.files:{},c=V(o.z_mm)?o.z_mm:{},d=H(c.max)&&c.max>0?c.max:H(t.base_mm)?t.base_mm+10:20,f=H(c.min)?Math.min(c.min,d):0,p=Lt(o.buildings,e.id,r);l.push({id:e.id,label:U(o.label)&&/^[\w-]{1,8}$/.test(o.label)?o.label:Ct(e.col,e.row),col:e.col,row:e.row,bboxUTM:e.bbox,z_mm:{min:f,max:d},files:{...E(s.preview)?{preview:s.preview}:{},...E(s.ready3mf)?{ready3mf:s.ready3mf}:{},...E(s[`3mf`])?{"3mf":s[`3mf`]}:{},...E(s.png)?{png:s.png}:{}},print:Rt(o.print),filamentEstimate_g:zt(o.filament_g),buildings:p,buildingCount:p.length||(V(o.buildings)&&H(o.buildings.kept)?o.buildings.kept:V(o.buildings)&&H(o.buildings.count)?o.buildings.count:0)})}l.sort((e,t)=>e.row-t.row||e.col-t.col);let d=V(e.layoutUTM)?e.layoutUTM:{},f=Math.max(l.length?Math.max(...l.map(e=>e.col))+1:0,xt(d.cols)&&d.cols<=50?d.cols:0),p=Math.max(l.length?Math.max(...l.map(e=>e.row))+1:0,xt(d.rows)&&d.rows<=50?d.rows:0),m=Mt(e.previewFrame??t.previewFrame);m.warning&&a.push(m.warning);let h=V(e.totals)?e.totals:{},g=Ht(l),_=H(e.keysNeeded)?e.keysNeeded:null,v={time_h:W(h.time_h)??g.time_h,filament_g:W(h.filament_g)??g.filament_g,keys:W(h.keys)??_??g.keys},y=e.model_mm,b=l.length?Math.max(...l.map(e=>e.z_mm.max)):0,x=Array.isArray(y)&&y.length>=2&&y.every(H)?[y[0],y[1],H(y[2])?y[2]:b]:V(y)&&H(y.w)&&H(y.d)?[y.w,y.d,H(y.h)?y.h:b]:[f*r,p*r,b],S=V(t.connectors)?t.connectors:{},C=V(e.filament)?e.filament:{};return{value:{key:n,name_de:U(t.name_de)&&t.name_de?t.name_de:n,scale:W(t.scale),tile_mm:r,tile_m:i,exag:W(t.exag),base_mm:W(t.base_mm),material:U(C.material)?C.material:U(e.material)?e.material:null,cols:f,rows:p,tiles:l,totals:v,model_mm:x,previewFrame:m.map,connectors:{enabled:S.enabled===!0,positions:Array.isArray(S.positions)&&S.positions.every(H)&&S.positions.length?S.positions:[.25,.75],length_mm:H(S.length_mm)?S.length_mm:10,waist_mm:H(S.waist_mm)?S.waist_mm:8,end_mm:H(S.end_mm)?S.end_mm:14},attribution:U(e.attribution)?e.attribution:``,disclaimer_de:U(e.disclaimer_de)?e.disclaimer_de:``},warnings:a}}function Ht(e){let t=t=>{if(!e.length)return null;let n=0;for(let r of e){let e=r.print?t(r.print):null;if(e===null)return null;n+=e}return n};return{time_h:t(e=>e.time_h),filament_g:t(e=>e.filament_g),keys:t(e=>e.keys)}}function Ut(e,t){let n={printed:0,total:e.length,time_h:0,timeUnknown:0,filament_g:0,filamentEstimated:0,filamentUnknown:0};for(let r of e)t.has(r.id)?n.printed++:(r.print?.time_h==null?n.timeUnknown++:n.time_h+=r.print.time_h,r.print?.filament_g==null?r.filamentEstimate_g==null?n.filamentUnknown++:(n.filament_g+=r.filamentEstimate_g,n.filamentEstimated++):n.filament_g+=r.print.filament_g);return n}function Wt(e,t,n,r,i,a=0){return{x:e*i+(e-(n-1)/2)*a-n*i/2,z:(t+1)*i+(t-(r-1)/2)*a-r*i/2}}function Gt(e,t,n,r=0){return{w:e*n+Math.max(0,e-1)*r,d:t*n+Math.max(0,t-1)*r}}function Kt(e){let t=new Set(e.map(e=>`${e.col},${e.row}`)),n=[];for(let r of e)t.has(`${r.col+1},${r.row}`)&&n.push({col:r.col,row:r.row,dir:`e`}),t.has(`${r.col},${r.row+1}`)&&n.push({col:r.col,row:r.row,dir:`s`});return n}function qt(e){return e.toLowerCase().replace(/ß/g,`ss`).normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/\s+/g,` `).trim()}function Jt(e,t,n=50){let r=qt(t);if(!r)return e.slice(0,n);let i=r.split(` `),a=e.filter(e=>{let t=qt(e.name_de);return i.every(e=>t.includes(e))});return a.sort((e,t)=>Number(!qt(e.name_de).startsWith(r))-Number(!qt(t.name_de).startsWith(r))||e.name_de.localeCompare(t.name_de,`de`)),a.slice(0,n)}function Yt(e=()=>typeof localStorage<`u`?localStorage:void 0){try{return e()??null}catch{return null}}function Xt(e,t,n){if(!e)return new Set;try{let r=e.getItem(vt+t);if(!r)return new Set;let i=JSON.parse(r),a=Array.isArray(i)?i:V(i)&&Array.isArray(i.printed)?i.printed:[];return new Set(a.filter(e=>U(e)&&(!n||n.has(e))))}catch{return new Set}}function Zt(e,t,n){if(!e)return!1;try{return e.setItem(vt+t,JSON.stringify({printed:[...n].sort(),updated:new Date().toISOString()})),!0}catch{return!1}}var Qt=`–`;function $t(e){if(e==null||!Number.isFinite(e))return Qt;if(e<1)return`${Math.round(e*60)} min`;let t=Math.floor(e),n=Math.round((e-t)*60);return n===60?`${t+1} h`:n?`${t} h ${String(n).padStart(2,`0`)} min`:`${t} h`}function G(e,t=0,n=``){if(e==null||!Number.isFinite(e))return Qt;let r=e.toLocaleString(`de-DE`,{maximumFractionDigits:t,minimumFractionDigits:t});return n?`${r} ${n}`:r}function en(e){return e?`1:${e.toLocaleString(`de-DE`).replace(/\./g,` `)}`:Qt}function tn(e,t,n){return E(n)?`${e}${encodeURIComponent(t)}/${n.split(`/`).map(encodeURIComponent).join(`/`)}`:null}function nn(e,t){if(!e)return null;try{let n=new URL(t),r=new URL(e.endsWith(`/`)?e:`${e}/`,t);return r.origin===n.origin?r.href:null}catch{return null}}var rn=new I(`#d9d9d6`),an=new I(`#9fd3a8`),on=new I(`#3a2a10`),sn=new I(`#7a4200`),cn=new I(`#5d646c`),ln=new I(`#ff9f1a`),un=1,dn=class{container;urlOf;events;renderer;scene=new _;camera;controls;composer;gtao;sun;table;root=new fe;keysGroup=new fe;marker;tiles=new Map;series=null;gap=0;hovered=null;selected=null;printed=new Set;dirty=!0;generation=0;loader=new Ee;raycaster=new ve;pointer=new P;downAt=null;tween=null;resizeObs;aoEnabled=!0;labelsVisible=!0;sunAzimuthDeg=315;sunElevationDeg=30;constructor(e,t,i={}){this.container=e,this.urlOf=t,this.events=i;let a=new l({antialias:!0,powerPreference:`high-performance`});a.setPixelRatio(Math.min(window.devicePixelRatio,2)),a.shadowMap.enabled=!0,a.shadowMap.type=1,a.toneMapping=7,a.outputColorSpace=C,e.appendChild(a.domElement),this.renderer=a,this.scene.background=new I(`#23272c`);let o=new _e(a);this.scene.environment=o.fromScene(new Je,.04).texture,this.scene.environmentIntensity=.3,o.dispose(),this.scene.add(new ae(`#ffffff`,`#6d737a`,.35)),this.sun=new ne(`#fff6e8`,2.8),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.6,this.sun.shadow.radius=3,this.scene.add(this.sun,this.sun.target),this.table=new n(new r(1,1),new h({color:`#5b5f63`,roughness:.95})),this.table.rotation.x=-Math.PI/2,this.table.receiveShadow=!0,this.scene.add(this.table,this.root,this.keysGroup),this.marker=pn(),this.marker.visible=!1,this.camera=new v(35,1,5,5e4),this.camera.position.set(0,1400,1400),this.controls=new Fe(this.camera,a.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.maxPolarAngle=Math.PI/2-.03,this.controls.minDistance=40,this.controls.maxDistance=8e3,this.controls.screenSpacePanning=!0,this.controls.addEventListener(`change`,()=>this.dirty=!0),this.controls.addEventListener(`start`,()=>this.tween=null),this.composer=new it(a),this.composer.addPass(new at(this.scene,this.camera)),this.gtao=new ht(this.scene,this.camera,1,1),this.gtao.updateGtaoMaterial({radius:6,distanceExponent:1.5,thickness:4,scale:1.2,samples:16}),this.gtao.blendIntensity=.85,this.composer.addPass(this.gtao),this.composer.addPass(new _t);let s=a.domElement;s.addEventListener(`pointermove`,e=>this.onPointerMove(e)),s.addEventListener(`pointerleave`,()=>this.setHover(null,null)),s.addEventListener(`pointerdown`,e=>this.downAt={x:e.clientX,y:e.clientY}),s.addEventListener(`pointerup`,e=>{if(!this.downAt)return;let t=Math.hypot(e.clientX-this.downAt.x,e.clientY-this.downAt.y);if(this.downAt=null,t>4)return;let n=this.pick(e);this.events.onSelect?.(n)}),this.resizeObs=new ResizeObserver(()=>this.resize()),this.resizeObs.observe(e),this.resize(),this.updateSun();let c=()=>{requestAnimationFrame(c),this.frame(performance.now())};requestAnimationFrame(c)}setSeries(e,t){this.clear(),this.series=e,this.printed=new Set(t);let n=e.tile_mm;for(let t of e.tiles)this.tiles.set(t.id,this.makeTile(t,n));this.layout(),this.updateSun(),this.fit(`oblique`,!1),this.loadPreviews(++this.generation),this.dirty=!0}makeTile(e,t){let r=new fe;r.name=`tile:${e.id}`;let a={value:new ie},o=new h({color:rn.clone(),roughness:.82,metalness:0,side:2});o.onBeforeCompile=e=>{e.uniforms.uTileEdge=a,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPos;
varying vec3 vWNrm;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNrm = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPos;
varying vec3 vWNrm;
uniform vec4 uTileEdge;`).replace(`#include <color_fragment>`,`#include <color_fragment>
          {
            float dEdge = min(min(vWPos.x - uTileEdge.x, uTileEdge.z - vWPos.x), min(vWPos.z - uTileEdge.y, uTileEdge.w - vWPos.z));
            float up = smoothstep(0.35, 0.6, abs(vWNrm.y));
            diffuseColor.rgb *= mix(1.0, mix(0.35, 1.0, smoothstep(0.35, 1.1, dEdge)), up);
          }`)};let s=Math.max(1,e.z_mm.max),c=new S(t,s,t);c.translate(t/2,s/2,-t/2);let l=new n(c,o);l.castShadow=l.receiveShadow=!0;let u=new n(c,new M({visible:!1}));u.userData.tileId=e.id;let d=new g().setFromPoints([new j(0,.4,0),new j(t,.4,0),new j(t,.4,-t),new j(0,.4,-t)]),f=new Te(d,new i({color:cn.clone()})),p=fn(e.label);return p.position.set(t/2,s+34,-t/2),r.add(l,u,f,p),this.root.add(r),{tile:e,group:r,material:o,edgeUniform:a,box:l,proxy:u,preview:null,previewState:(e.files.preview,`box`),outline:f,label:p}}clear(){this.generation++,this.marker.removeFromParent(),this.marker.visible=!1;for(let e of this.tiles.values())hn(e.group),e.material.dispose(),e.group.removeFromParent();this.tiles.clear(),hn(this.keysGroup),this.keysGroup.clear(),this.hovered=this.selected=null}layout(){let e=this.series;if(!e)return;let t=e.tile_mm;for(let n of this.tiles.values()){let r=Wt(n.tile.col,n.tile.row,e.cols,e.rows,t,this.gap);n.group.position.set(r.x,0,r.z),n.edgeUniform.value.set(r.x,r.z-t,r.x+t,r.z)}let n=Gt(e.cols,e.rows,t,this.gap),r=Math.max(n.w,n.d)*3+400;this.table.scale.set(r,r,1),this.buildKeys(),this.updateSun(),this.dirty=!0}buildKeys(){hn(this.keysGroup),this.keysGroup.clear();let e=this.series;if(!e||!e.connectors.enabled||this.gap<4)return;let{length_mm:t,waist_mm:r,end_mm:i,positions:a}=e.connectors,o=new re;o.moveTo(-t,-i/2),o.lineTo(0,-r/2),o.lineTo(t,-i/2),o.lineTo(t,i/2),o.lineTo(0,r/2),o.lineTo(-t,i/2),o.closePath();let s=new de(o,{depth:1.85,bevelEnabled:!1});s.rotateX(-Math.PI/2);let c=new h({color:`#f0a040`,roughness:.6}),l=e.tile_mm;for(let t of Kt(e.tiles)){let r=Wt(t.col,t.row,e.cols,e.rows,l,this.gap);for(let e of a){let i=new n(s,c);i.castShadow=!0,t.dir===`e`?i.position.set(r.x+l+this.gap/2,.2,r.z-l*(1-e)):(i.position.set(r.x+l*e,.2,r.z+this.gap/2),i.rotation.y=Math.PI/2),this.keysGroup.add(i)}}}setExplode(e){this.gap=Math.max(0,e),this.layout()}setPrinted(e){this.printed=new Set(e),this.restyle()}setSelected(e){this.selected=e,this.restyle()}setHoverExternal(e){this.hovered=e,this.restyle()}setLabelsVisible(e){this.labelsVisible=e;for(let t of this.tiles.values())t.label.visible=e;this.dirty=!0}setAo(e){this.aoEnabled=e,this.dirty=!0}setSun(e,t){this.sunAzimuthDeg=e,this.sunElevationDeg=t,this.updateSun()}restyle(){for(let[e,t]of this.tiles){t.material.color.copy(this.printed.has(e)?an:rn),t.material.emissive.copy(e===this.selected?sn:e===this.hovered?on:new I(0));let n=e===this.selected||e===this.hovered;t.outline.material.color.copy(n?ln:cn),t.label.material.color.set(e===this.selected?`#ffd27a`:this.printed.has(e)?`#b9f0c2`:`#ffffff`)}this.dirty=!0}updateSun(){let e=this.series,t=e?Gt(e.cols,e.rows,e.tile_mm,this.gap):{w:1e3,d:1e3},n=Math.hypot(t.w,t.d)/2+60,r=this.sunAzimuthDeg*Math.PI/180,i=this.sunElevationDeg*Math.PI/180,a=new j(Math.sin(r)*Math.cos(i),Math.sin(i),-Math.cos(r)*Math.cos(i));this.sun.position.copy(a.multiplyScalar(n*3)),this.sun.target.position.set(0,0,0);let o=this.sun.shadow.camera;o.left=o.bottom=-n,o.right=o.top=n,o.near=n*.5,o.far=n*6,o.updateProjectionMatrix(),this.dirty=!0}async loadPreviews(e){let t=[...this.tiles.values()].filter(e=>e.tile.files.preview&&this.urlOf(e.tile)),n=this.controls.target;t.sort((e,t)=>e.group.position.distanceToSquared(n)-t.group.position.distanceToSquared(n));let r=0,i=0,a=t.length;this.events.onPreviewProgress?.(0,a,0);let o=async()=>{for(let n=t.shift();n;n=t.shift()){if(e!==this.generation)return;n.previewState=`loading`;try{let t=await this.loader.loadAsync(this.urlOf(n.tile));if(e!==this.generation){hn(t.scene);return}this.attachPreview(n,t.scene),r++}catch(e){console.warn(`Druckvorschau: ${n.tile.id} preview failed`,e),n.previewState=`error`,i++}this.events.onPreviewProgress?.(r,a,i),this.dirty=!0}};await Promise.all([o(),o(),o(),o()])}attachPreview(e,t){let n=this.series,r=new fe;r.matrixAutoUpdate=!1,r.matrix.fromArray(Pt(n.previewFrame,n.tile_mm)),r.add(t),t.traverse(t=>{let n=t;if(!n.isMesh)return;let r=Array.isArray(n.material)?n.material:[n.material];for(let e of r)mn(e);if(n.material=e.material,!n.geometry.attributes.normal){if((/building/i.test(n.name)||/building/i.test(n.parent?.name??``))&&n.geometry.index){let e=n.geometry.toNonIndexed();n.geometry.dispose(),n.geometry=e}n.geometry.computeVertexNormals()}n.castShadow=n.receiveShadow=!0}),r.updateMatrixWorld(!0);let i=new w().setFromObject(r),a=Ft(i.min,i.max,n.tile_mm);(a.x||a.z)&&(console.warn(`Druckvorschau: ${e.tile.id} preview origin shifted by`,a),r.matrix.premultiply(new N().makeTranslation(a.x,0,a.z))),e.group.add(r),e.box.visible=!1,e.preview=r,e.previewState=`mesh`;let o=i.max.y>0?i.max.y:e.tile.z_mm.max;e.label.position.y=o+34}previewStates(){return Object.fromEntries([...this.tiles].map(([e,t])=>[e,t.previewState]))}showMarker(e,t,n){let r=this.tiles.get(e);if(!r)return;let i=r.tile.z_mm.max;if(r.preview){r.group.updateMatrixWorld(!0);let e=new j(t,2e3,-n).applyMatrix4(r.group.matrixWorld);this.raycaster.set(e,new j(0,-1,0));let a=this.raycaster.intersectObject(r.preview,!0)[0];a&&(i=a.point.y)}r.group.add(this.marker),this.marker.position.set(t,i,-n),this.marker.visible=!0,this.dirty=!0}hideMarker(){this.marker.visible=!1,this.dirty=!0}fit(e=`keep`,t=!0){let n=this.series;if(!n)return;let r=Gt(n.cols,n.rows,n.tile_mm,this.gap),i=Math.hypot(r.w,r.d)/2,a=this.camera.fov*Math.PI/180,o=Math.min(a,2*Math.atan(Math.tan(a/2)*this.camera.aspect)),s=i/Math.sin(o/2)*.88,c=new j(0,n.model_mm[2]*.3,0),l;l=e===`top`?new j(0,1,1e-4):e===`oblique`?new j(0,Math.sin(.75),Math.cos(.75)):this.camera.position.clone().sub(this.controls.target).normalize(),this.moveTo(c,c.clone().add(l.multiplyScalar(s)),t)}focusTile(e){let t=this.tiles.get(e),n=this.series;if(!t||!n)return;let r=n.tile_mm,i=t.group.position.clone().add(new j(r/2,t.tile.z_mm.max*.5,-r/2)),a=this.camera.position.clone().sub(this.controls.target).normalize();a.y<.35&&(a.y=.35),a.normalize();let o=this.camera.fov*Math.PI/180,s=r*.85/Math.tan(o/2)*Math.max(1,1/this.camera.aspect);this.moveTo(i,i.clone().add(a.multiplyScalar(s)),!0)}moveTo(e,t,n){n?this.tween={from:this.controls.target.clone(),to:e,camFrom:this.camera.position.clone(),camTo:t,t0:performance.now(),ms:550}:(this.tween=null,this.controls.target.copy(e),this.camera.position.copy(t),this.controls.update(),this.dirty=!0)}pick(e){let t=this.renderer.domElement.getBoundingClientRect();return this.pointer.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.raycaster.setFromCamera(this.pointer,this.camera),this.raycaster.intersectObjects([...this.tiles.values()].map(e=>e.proxy),!1)[0]?.object.userData.tileId??null}onPointerMove(e){e.buttons||this.setHover(this.pick(e),e)}setHover(e,t){e!==this.hovered&&(this.hovered=e,this.restyle()),this.events.onHover?.(e,t)}resize(){let e=Math.max(1,this.container.clientWidth),t=Math.max(1,this.container.clientHeight);this.renderer.setSize(e,t,!1),this.composer.setSize(e,t),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.dirty=!0}frame(e){if(this.tween){let t=Math.min(1,(e-this.tween.t0)/this.tween.ms),n=t<.5?4*t*t*t:1-(-2*t+2)**3/2;this.controls.target.lerpVectors(this.tween.from,this.tween.to,n),this.camera.position.lerpVectors(this.tween.camFrom,this.tween.camTo,n),t>=1&&(this.tween=null),this.dirty=!0}this.controls.update()&&(this.dirty=!0),this.dirty&&(this.dirty=!1,this.render())}render(){if(this.camera.layers.set(0),this.aoEnabled?this.composer.render():this.renderer.render(this.scene,this.camera),!this.labelsVisible)return;let e=this.scene.background;this.scene.background=null,this.camera.layers.set(un),this.renderer.autoClear=!1,this.renderer.render(this.scene,this.camera),this.renderer.autoClear=!0,this.camera.layers.set(0),this.scene.background=e}step(e=1){for(let t=0;t<e;t++)this.dirty=!0,this.frame(performance.now()+1e6)}stats(){let e=this.renderer.info;return{triangles:e.render.triangles,calls:e.render.calls,geometries:e.memory.geometries,textures:e.memory.textures}}};function fn(t){let n=document.createElement(`canvas`);n.width=160,n.height=80;let r=n.getContext(`2d`);r.fillStyle=`rgba(20,22,26,0.82)`,r.beginPath(),r.roundRect(4,6,152,68,16),r.fill(),r.fillStyle=`#ffffff`,r.font=`700 ${t.length>2?44:54}px system-ui, -apple-system, Helvetica, Arial, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(t,80,42);let i=new e(n);i.colorSpace=C,i.anisotropy=4;let a=new ce(new O({map:i,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}));return a.scale.set(76,38,1),a.layers.set(un),a.renderOrder=10,a}function pn(){let e=new fe,t=new h({color:`#e5402a`,roughness:.4,emissive:`#5a0d00`}),r=new n(new xe(4,22,20),t);r.rotation.x=Math.PI,r.position.y=11;let i=new n(new pe(7,24,16),t);return i.position.y=26,r.castShadow=i.castShadow=!0,e.add(r,i),e}function mn(e){for(let t of Object.values(e))t instanceof te&&t.dispose();e.dispose()}function hn(e){e.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let e of n)mn(e)})}var K=e=>document.querySelector(e),q=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),gn=new URLSearchParams(location.search),_n=nn(gn.get(`root`),location.href)??we(),vn=Yt(),J={status:K(`#pv-status`),series:K(`#pv-series`),info:K(`#pv-info`),summary:K(`#pv-summary`),grid:K(`#pv-grid`),detail:K(`#pv-detail`),card:K(`#pv-card`),explode:K(`#pv-explode`),explodeVal:K(`#pv-explode-val`),sun:K(`#pv-sun`),labels:K(`#pv-labels`),ao:K(`#pv-ao`),search:K(`#pv-search`),results:K(`#pv-results`),progress:K(`#pv-progress`),warn:K(`#pv-warn`)},Y=null,X=new Set,Z=null,yn=null,Q=null,bn=new Map,$=new dn(K(`#pv-viewport`),e=>Y&&e.files.preview?tn(_n,Y.key,e.files.preview):null,{onHover(e,t){e!==yn&&(yn=e,On()),jn(e,t)},onSelect(e){Nn(e,!0)},onPreviewProgress(e,t,n){J.progress.textContent=t?`3D-Vorschau ${e}/${t}${n?` · ${n} fehlgeschlagen`:``}`:`keine 3D-Vorschau in den Daten – Kacheln als Quader`,J.progress.classList.toggle(`done`,e+n>=t)}});window.slePrint={scene:$,step:e=>$.step(e),select:e=>Nn(e,!0),state:()=>({series:Y?.key,selected:Z,printed:[...X],previews:$.previewStates(),stats:$.stats()})};async function xn(e){let t=await fetch(e,{cache:`no-cache`});if(!t.ok)throw Error(`${t.status} ${e}`);return t.json()}async function Sn(){let e=[];try{e=oe(await xn(`${_n}series.json`))}catch{}let t=gn.get(`series`);if(t&&/^[\w.-]{1,64}$/.test(t)&&!e.includes(t)&&e.unshift(t),!e.length){wn(`Keine Druckserie gefunden (print/series.json fehlt).`,!0);return}for(let t of e)J.series.add(new Option(t,t));let n=t&&e.includes(t)?t:e.includes(`karlsberg-2300`)?yt:e[0];J.series.value=n,J.series.addEventListener(`change`,()=>{let e=new URL(location.href);e.searchParams.set(`series`,J.series.value),history.replaceState(null,``,e),Cn(J.series.value)}),await Cn(n)}async function Cn(e){wn(`Lade ${e} …`);let t;try{t=Vt(await xn(`${_n}${encodeURIComponent(e)}/index.json`))}catch(t){wn(`Serie ${e} nicht lesbar: ${t.message}`,!0);return}Y=t.value,J.warn.hidden=!t.warnings.length,J.warn.textContent=t.warnings.slice(0,5).join(` · `);for(let e of t.warnings)console.warn(e);bn.clear();for(let e of Y.tiles)bn.set(e.id,e);X=Xt(vn,Y.key,new Set(bn.keys())),Z=yn=null,Q=null,$.setSeries(Y,X),$.setExplode(Number(J.explode.value)),$.fit(`oblique`,!1),document.title=`Druckvorschau – ${Y.name_de}`,wn(``),Tn(),Dn(),En(),Mn(),Fn()}function wn(e,t=!1){J.status.textContent=e,J.status.hidden=!e,J.status.classList.toggle(`error`,t)}function Tn(){let e=Y,[t,n,r]=e.model_mm;J.info.innerHTML=`
    <div class="pv-kv"><span>Maßstab</span><b>${q(en(e.scale))}</b></div>
    <div class="pv-kv"><span>Überhöhung</span><b>${e.exag?`${G(e.exag,1)}×`:`–`}</b></div>
    <div class="pv-kv"><span>Raster</span><b>${e.cols} × ${e.rows}${e.tiles.length<e.cols*e.rows?`, ${e.tiles.length} von ${e.cols*e.rows} vorhanden`:` = ${e.tiles.length} Kacheln`}</b></div>
    <div class="pv-kv"><span>Kachel</span><b>${G(e.tile_mm,1)} mm${e.tile_m?` (${G(e.tile_m)} m)`:``}</b></div>
    <div class="pv-kv"><span>Modell</span><b>${G(t/1e3,2)} × ${G(n/1e3,2)} m, ${G(r,0)} mm hoch</b></div>
    ${e.material?`<div class="pv-kv"><span>Material</span><b>${q(e.material)}</b></div>`:``}
    <div class="pv-kv"><span>Gesamt</span><b>${e.totals.time_h==null&&e.totals.filament_g==null?`– (noch nicht gesliced)`:`${q($t(e.totals.time_h))} · ${q(G(e.totals.filament_g,0,`g`))}`}</b></div>`,K(`#pv-attr`).textContent=[e.disclaimer_de,e.attribution].filter(Boolean).join(` · `)}function En(){let e=Y,t=Ut(e.tiles,X),n=t.timeUnknown===t.total-t.printed&&t.total>t.printed?`–`:`${$t(t.time_h)}${t.timeUnknown?` + ${t.timeUnknown} ohne Angabe`:``}`,r=t.filamentUnknown===t.total-t.printed&&t.total>t.printed?`–`:`${t.filamentEstimated?`≈ `:``}${G(t.filament_g/1e3,2,`kg`)}`,i=t.total?100*t.printed/t.total:0;J.summary.innerHTML=`
    <div class="pv-bar"><i style="width:${i.toFixed(1)}%"></i></div>
    <span><b>${t.printed}/${t.total}</b> gedruckt</span>
    <span title="Restliche Druckzeit (Summe der noch nicht gedruckten Kacheln)">Rest <b>${q(n)}</b></span>
    <span title="Restliches Filament${t.filamentEstimated?` (teils Schätzung der Pipeline)`:``}">Filament <b>${q(r)}</b></span>
    <span title="Verbindungsschlüssel (Schwalbenschwanz) insgesamt">Schlüssel <b>${q(G(e.totals.keys))}</b></span>`}function Dn(){let e=Y,t=Tt(e.tiles,e.cols,e.rows);J.grid.style.gridTemplateColumns=`18px repeat(${e.cols}, 1fr)`;let n=[`<span></span>`];for(let t=0;t<e.cols;t++)n.push(`<span class="pv-axis">${q(Ct(t,0).replace(/\d+$/,``))}</span>`);t.forEach((e,t)=>{n.push(`<span class="pv-axis">${t+1}</span>`);for(let t of e)t?n.push(`<div class="pv-cell" data-id="${q(t.id)}" role="button" tabindex="0" title="${q(t.id)}"><span class="pv-cell-label">${q(t.label)}</span><label class="pv-cell-check" title="gedruckt"><input type="checkbox" data-print="${q(t.id)}" aria-label="${q(t.label)} gedruckt"></label></div>`):n.push(`<span class="pv-cell empty"></span>`)}),J.grid.innerHTML=n.join(``),On()}function On(){for(let e of J.grid.querySelectorAll(`.pv-cell[data-id]`)){let t=e.dataset.id;e.classList.toggle(`printed`,X.has(t)),e.classList.toggle(`sel`,t===Z),e.classList.toggle(`hover`,t===yn);let n=e.querySelector(`input[data-print]`);n&&(n.checked=X.has(t))}}J.grid.addEventListener(`click`,e=>{let t=e.target;if(t.closest(`.pv-cell-check`))return;let n=t.closest(`.pv-cell[data-id]`);n&&Nn(n.dataset.id,!0)}),J.grid.addEventListener(`keydown`,e=>{let t=e.target.closest(`.pv-cell[data-id]`);t&&(e.key===`Enter`||e.key===` `)&&e.target===t&&(e.preventDefault(),Nn(t.dataset.id,!0))}),J.grid.addEventListener(`change`,e=>{let t=e.target;t.dataset.print&&kn(t.dataset.print,t.checked)}),J.grid.addEventListener(`pointerover`,e=>{let t=e.target.closest(`.pv-cell[data-id]`)?.dataset.id??null;t!==yn&&(yn=t,$.setHoverExternal(t),On())}),J.grid.addEventListener(`pointerleave`,()=>{yn=null,$.setHoverExternal(null),On()});function kn(e,t){t?X.add(e):X.delete(e),Zt(vn,Y.key,X)||wn(`Hinweis: Fortschritt kann in diesem Browser nicht gespeichert werden.`,!0),$.setPrinted(X),On(),En(),Mn()}function An(e,t=1/0){let n=e.print,r=e.files.ready3mf??e.files[`3mf`],i=r&&Y?tn(_n,Y.key,r):null,a=e.buildings.map(e=>e.name_de),o=n?.filament_g==null?e.filamentEstimate_g==null?`–`:`≈ ${G(e.filamentEstimate_g,0,`g`)} (Schätzung)`:G(n.filament_g,0,`g`);return`
    <div class="pv-kv"><span>Kachel</span><b>${q(e.id)}</b></div>
    <div class="pv-kv"><span>Datei</span><b class="pv-file">${r?i?`<a href="${q(i)}" download>${q(r)}</a>`:q(r):`–`}</b></div>
    <div class="pv-kv"><span>Druckzeit</span><b>${q($t(n?.time_h))}</b></div>
    <div class="pv-kv"><span>Filament</span><b>${q(o)}</b></div>
    <div class="pv-kv"><span>Schichten</span><b>${q(G(n?.layers))}</b></div>
    <div class="pv-kv"><span>Schlüssel</span><b>${q(G(n?.keys))}</b></div>
    <div class="pv-kv"><span>Höhe</span><b>${q(G(e.z_mm.max,1,`mm`))}</b></div>
    <div class="pv-kv"><span>Gebäude</span><b>${e.buildings.length?`${e.buildings.length}`:e.buildingCount?`${G(e.buildingCount)} (LoD2)`:`–`}</b></div>
    ${a.length?`<div class="pv-names">${a.slice(0,t).map(e=>q(e)).join(` · `)}${a.length>t?` · <span class="pv-dim">+ ${a.length-t} weitere</span>`:``}</div>`:``}`}function jn(e,t){let n=e?bn.get(e):void 0;if(!n||!t){J.card.hidden=!0;return}J.card.innerHTML=`<div class="pv-card-head"><b>${q(n.label)}</b>${X.has(n.id)?`<span class="pv-badge">gedruckt</span>`:``}</div>${An(n,6)}`,J.card.hidden=!1;let r=K(`#pv-viewport`).getBoundingClientRect(),i=J.card.offsetWidth,a=J.card.offsetHeight,o=t.clientX-r.left+16,s=t.clientY-r.top+16;o+i>r.width-8&&(o=t.clientX-r.left-i-16),s+a>r.height-8&&(s=Math.max(8,r.height-a-8)),J.card.style.transform=`translate(${Math.max(8,o)}px, ${s}px)`}function Mn(){let e=Z?bn.get(Z):void 0;e?(J.detail.innerHTML=`
    <div class="pv-detail-head"><b>${q(e.label)}</b>
      <label class="pv-check"><input type="checkbox" id="pv-detail-printed" ${X.has(e.id)?`checked`:``}> gedruckt</label>
      <button type="button" class="pv-btn" id="pv-detail-close" title="Auswahl aufheben">×</button></div>
    ${An(e)}`,K(`#pv-detail-printed`).addEventListener(`change`,t=>kn(e.id,t.target.checked)),K(`#pv-detail-close`).addEventListener(`click`,()=>Nn(null,!1))):J.detail.innerHTML=`<p class="pv-dim">Kachel anklicken (3D-Ansicht oder Raster), um sie auszuwählen.</p>`}function Nn(e,t){Z=e&&bn.has(e)?e:null,$.setSelected(Z),Q&&Q.tileId!==Z&&(Q=null,$.hideMarker(),Fn()),Z&&t&&$.focusTile(Z),On(),Mn()}function Pn(){return Y?Y.tiles.flatMap(e=>e.buildings):[]}function Fn(){let e=Pn();if(!e.length){J.results.innerHTML=`<li class="pv-dim">Keine Rekonstruktionsgebäude in dieser Serie.</li>`,J.search.disabled=!0;return}J.search.disabled=!1;let t=Jt(e,J.search.value);J.results.innerHTML=t.length?t.map(e=>{let t=bn.get(e.tileId);return`<li><button type="button" class="pv-result${Q?.id===e.id&&Q.tileId===e.tileId?` on`:``}" data-tile="${q(e.tileId)}" data-b="${q(e.id)}"><span>${q(e.name_de)}</span><b>${q(t.label)}</b></button></li>`}).join(``):`<li class="pv-dim">Kein Treffer.</li>`}J.search.addEventListener(`input`,Fn),J.results.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-b]`);if(!t)return;let n=Pn().find(e=>e.id===t.dataset.b&&e.tileId===t.dataset.tile);n&&(Nn(n.tileId,!0),Q=n,$.showMarker(n.tileId,n.x_mm,n.y_mm),Fn())});function In(){let e=Number(J.explode.value);J.explodeVal.textContent=e?`${e} mm`:`aus`,$.setExplode(e),Q&&$.showMarker(Q.tileId,Q.x_mm,Q.y_mm)}J.explode.addEventListener(`input`,In),J.sun.addEventListener(`input`,()=>$.setSun(Number(J.sun.value),30)),J.labels.addEventListener(`change`,()=>$.setLabelsVisible(J.labels.checked)),J.ao.addEventListener(`change`,()=>$.setAo(J.ao.checked)),K(`#pv-top`).addEventListener(`click`,()=>$.fit(`top`)),K(`#pv-oblique`).addEventListener(`click`,()=>$.fit(`oblique`)),K(`#pv-fit`).addEventListener(`click`,()=>$.fit(`keep`)),addEventListener(`keydown`,e=>{e.target.closest(`input[type=text], input[type=search], textarea, select`)||e.ctrlKey||e.metaKey||e.altKey||(e.key===`t`?$.fit(`top`):e.key===`s`?$.fit(`oblique`):e.key===`f`?$.fit(`keep`):e.key===`l`?(J.labels.checked=!J.labels.checked,$.setLabelsVisible(J.labels.checked)):e.key===`Escape`&&Nn(null,!1))}),In(),Sn();