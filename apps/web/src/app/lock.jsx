'use client'
import {Canvas,useThree} from '@react-three/fiber'
import {useMemo} from 'react'
import {Shape,Path} from 'three'
const brass='#f3bb6d',steel='#afc4df'
function Metal({color=brass}){return <meshStandardMaterial color={color} metalness={.63} roughness={.28}/>}
function Ring({radius,hole,z,depth,color}){const shape=useMemo(()=>{const s=new Shape(),p=new Path();s.absarc(0,0,radius,0,Math.PI*2,false);p.absarc(0,0,hole,0,Math.PI*2,true);s.holes.push(p);return s},[radius,hole]);return <mesh position-z={z}><extrudeGeometry args={[shape,{depth,curveSegments:48,bevelSegments:4,bevelSize:.022,bevelThickness:.025}]}/><Metal color={color}/></mesh>}
function Bar({size,at,color}){return <mesh position={at}><boxGeometry args={size}/><Metal color={color}/></mesh>}
function Mechanism({p}){
 const aspect=useThree(x=>x.size.width/x.size.height),spread=Math.sin(Math.PI*p),turn=Math.max(0,(p-.72)/.28)*1.45
 return <group rotation={[.19+.22*spread, -.26-p*.94,.13-spread*.21]} scale={(1.12-.33*spread-.26*p)*Math.min(1,aspect/.99)} position={[spread*.79+.42*p,.24*spread,0]}>
 <Ring radius={1.05} hole={.64} z={-1.4} depth={1.9} color={steel}/><Ring radius={1.17} hole={.65} z={.49} depth={.15} color={steel}/>
 <Ring radius={1.115} hole={1.07} z={.66} depth={.04} color="#33425c"/>
 {[-1,1].map(t=><mesh rotation-x={1.57} key={t} position={[t*.87,0,.68]}><cylinderGeometry args={[.072,.072,.03,24]}/><Metal color="#233342"/></mesh>)}
 <group position-z={spread*1.45} rotation-z={turn}>
 <mesh rotation-x={Math.PI/2} position-z={-.22}><cylinderGeometry args={[.59,.59,1.9,72]}/><Metal/></mesh>
 <Ring radius={.56} hole={.51} z={.74} depth={.04}/>
 <Bar at={[0,0,.745]} size={[.12,.72,.035]} color="#111520"/>
 {[0,1,2,3].map(j=><group key={j} position={[0,.27+spread*(1.58+.13*j),-.83+.36*j]}><mesh><cylinderGeometry args={[.12,.12,.57,28]}/><Metal/></mesh><mesh position-y={.3}><cylinderGeometry args={[.135,.135,.08,28]}/><Metal color={steel}/></mesh></group>)}
 <group position-z={spread*1.25}>
 <Bar at={[0,0,1.06]} size={[.083,.38,1.6]}/><Bar at={[0,-.18,1.55]} size={[.12,.05,.68]} color={steel}/>
 <group position-z={2.23} rotation-y={Math.PI/2}><Ring radius={.54} hole={.31} depth={.09} z={-.045}/></group>
 </group></group></group>
}
export default function Lock({p}){return <Canvas frameloop="demand" dpr={[1,1.5]} gl={{alpha:true,antialias:true}} camera={{position:[0,0,8],fov:43}}><ambientLight intensity={1.15}/><directionalLight position={[4,6,5]} intensity={3.4}/><directionalLight position={[-5,1,2]} color="#74aaff" intensity={4}/><pointLight position={[1,-3,4]} intensity={55} color="#ffc275"/><Mechanism p={p}/></Canvas>}
