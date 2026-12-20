'use client'
import {useState,useEffect,useRef} from 'react'
import dynamic from 'next/dynamic'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Request,useMotion,path,tel} from './contact'
import i from './info.json'
const Lock=dynamic(()=>import('./lock'),{ssr:false})
const chapters=[['A fechadura','Porta trancada? Informe se a chave está com você ou ficou do outro lado.'],['O cilindro','A chave entra, mas não gira? Conte o que aconteceu sem forçar o movimento.'],['A chave','Se perdeu a chave ou precisa de uma cópia, pergunte sobre o atendimento para o seu modelo.'],['Abertura','Ligue para combinar o atendimento. A disponibilidade depende da confirmação do chaveiro.']]
export default function Home(){
 const [motion,control]=useMotion(),[p,set]=useState(0),[topic,pick]=useState(0),[gl,enable]=useState(false)
 const loader=useRef(null),counter=useRef(null),ran=useRef(false)
 useEffect(()=>{enable(!!document.createElement('canvas').getContext('webgl2'))},[])
 useEffect(()=>{
 if(motion==='loading')return
 if(motion!=='play'||ran.current){loader.current.style.display='none';return}
 ran.current=true
 const tl=gsap.timeline().to(counter.current,{innerText:100,snap:{innerText:1},duration:1,ease:'power2.inOut'}).fromTo('.meter',{scaleX:0},{scaleX:1,duration:1},0).to(loader.current,{yPercent:-100,duration:.52,ease:'power3.inOut'}).from('h1',{clipPath:'inset(100% 0 0)',duration:.55},1.18).set(loader.current,{display:'none'})
 return()=>{tl.kill();gsap.set('h1',{clearProps:'clipPath'})}
 },[motion])
 useEffect(()=>{if(motion!=='play'||!gl)return;gsap.registerPlugin(ScrollTrigger)
 const st=ScrollTrigger.create({trigger:'#atendimento',start:'top top',end:'bottom bottom',onUpdate:t=>set(t.progress)})
 return()=>st.kill()},[motion,gl])
 const index=p<.23?0:p<.47?1:p<.82?2:3
 return <main className={motion} data-gl={gl}>{control}
 <header><a className="mark" href="#inicio">NEW<span>CHAVEIRO</span></a><a className="phone" href={tel}>Ligar agora ↗</a></header>
 <section id="inicio"><video muted loop playsInline src={path+'scene.mp4'} poster={path+'cover.webp'}/><div><small>Centro • Taubaté, SP</small><h1>Precisa de um chaveiro?</h1><a href={tel}>{i.phone} ↗</a></div><a className="scroll" href="#atendimento">Explore a fechadura ↓</a><aside ref={loader} aria-hidden><div><b ref={counter}>0</b>%</div><i className="meter"/></aside></section>
 <section id="atendimento" className={gl&&motion!=='reduced'?'long':''}><div className="stage" data-progress={p.toFixed(3)}>
 <div className="model">{gl&&motion!=='reduced'?<Lock p={p}/>:<img src={path+'detail.webp'} alt="Chave em uma porta"/>}</div>
 <article><small>0{index+1} / 04 &nbsp; • &nbsp; New Chaveiro</small><h2>{chapters[index][0]}</h2><p>{chapters[index][1]}</p><a href="#assuntos">Escolher assunto ↓</a></article>
 <div className="rail"><i style={{transform:'scaleY('+p+')'}}/></div></div></section>
 <section id="assuntos"><small>Atendimento</small><h2>Qual é a situação?</h2><div>{i.topics.map((t,j)=><a className="row" key={t} href="#pedido" onClick={()=>pick(j)}><span>0{j+1}</span>{t} <b>↘</b></a>)}</div></section>
 <section id="pedido"><div><h2>Fale com o chaveiro.</h2><p>Descreva a situação e confirme se há atendimento para o seu bairro. Evite enviar fotos dos dentes da chave.</p><a href={tel}>{i.phone} ↗</a></div><Request choice={topic} select={pick}/></section>
 <section id="duvidas"><h2>Antes de ligar</h2><details><summary>Como confirmar o valor?</summary><p>Informe o tipo de chave ou porta. Pergunte se há custo de deslocamento e se o orçamento inclui peças.</p></details><details><summary>Preciso de atendimento agora. Como faço?</summary><p>Ligue e confirme a disponibilidade e o tempo estimado para seu endereço.</p></details></section>
 <section id="regiao"><video playsInline muted loop src={path+'story.mp4'} poster={path+'detail.webp'}/><div><small>Taubaté • SP</small><h2>Centro</h2><p>{i.address}</p><a href={i.maps}>Ver no Maps ↗</a></div></section>
 <section id="contato"><a href={tel}>{i.phone} ↗</a><a href="#pedido">WhatsApp ↑</a><small>New Chaveiro · Prévia independente · Imagens e modelo ilustrativos</small></section></main>}
