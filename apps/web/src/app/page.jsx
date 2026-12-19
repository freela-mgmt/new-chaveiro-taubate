'use client'
import {useEffect,useState} from 'react'
import i from './info.json'
const path='/'+i.slug+'/',phone='tel:+'+i.number,wa='https://wa.me/'+i.number+'?text='
function Logo(){return <a className="logo" href="#inicio"><svg width="37" height="42" aria-hidden viewBox="0 0 40 44"><circle cx="13" cy="14" r="10" fill="none" stroke="currentColor" strokeWidth="5"/><path d="M20 22L37 39m-9-9 6-6m-2 11 6-6" stroke="currentColor" strokeWidth="5"/></svg><span>{i.brand}<small>{i.subtitle}</small></span></a>}
export default function Home(){
 const [play,set]=useState(false),[topic,choose]=useState(0),[district,locate]=useState(''),[note,write]=useState('')
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)'),sync=()=>set(!m.matches);sync();m.addEventListener('change',sync);return()=>m.removeEventListener('change',sync)},[])
 useEffect(()=>{const vs=document.querySelectorAll('video');vs.forEach(v=>play?v.play().catch(()=>set(false)):v.pause())
 const item=document.querySelector('.portrait'),move=()=>{item.style.transform=play?'translateY('+Math.max(-30,Math.min(30,(innerHeight/2-item.parentNode.getBoundingClientRect().top)*.065))+'px)':'none'}
 move();if(play)addEventListener('scroll',move,{passive:true});return()=>removeEventListener('scroll',move)},[play])
 const message='Olá, '+i.brand+'! Gostaria de consultar atendimento. Assunto: '+i.topics[topic]+'.'+(district.trim()?' Bairro: '+district.trim()+'.':'')+(note.trim()?' '+note.trim():'')
 return <main className={play?'on':'off'}>
 <header><Logo/><nav><a href="#assuntos">Serviços</a><a href="#regiao">Localização</a><a href="#duvidas">Dúvidas</a></nav><a className="phone" href={phone}>Ligar agora ↗</a></header>
 <button className="pause" onClick={()=>set(!play)}><span aria-hidden>{play?'Ⅱ':'▶'}</span> {play?'Pausar':'Retomar'} movimento</button>
 <section id="inicio"><div className="scene"><video muted loop playsInline preload="metadata" poster={path+'cover.webp'} src={path+'scene.mp4'} aria-hidden/></div>
 <h1>{i.headline}</h1><div className="pitch"><p>{i.lead}</p><a href={phone} className="cta">Ligar para o chaveiro <span>↗</span></a></div>
 <div className="place">Centro · Taubaté, SP</div></section>
 <section id="assuntos"><small>Atendimento em Taubaté</small><h2>Qual é a situação?</h2>
 <div className="requests">{i.topics.map((t,k)=><a key={t} className="row" href="#pedido" onClick={()=>choose(k)}>{t}<span>↘</span></a>)}</div><p>Selecione uma opção e consulte a disponibilidade do serviço.</p></section>
 <section id="atendimento"><div className="still"><img className="portrait" alt="" src={path+'detail.webp'}/></div><article><small>Antes de ligar</small><h2>{i.story}</h2><p>{i.paragraph}</p><a href={phone}>Ligar para {i.phone} ↗</a></article><video src={path+'story.mp4'} muted loop playsInline poster={path+'cover.webp'} aria-hidden/></section>
 <section id="pedido" className="split"><div><small>Orçamento</small><h2>Vamos conversar?</h2><p>Prepare o pedido aqui e revise a mensagem no WhatsApp antes de enviar.</p></div>
 <div><label>Assunto<select value={topic} onChange={e=>choose(Number(e.target.value))}>{i.topics.map((t,k)=><option key={t} value={k}>{t}</option>)}</select></label>
 <label>Bairro<input value={district} onChange={e=>locate(e.target.value)} maxLength="70" placeholder="Seu bairro"/></label>
 <label>{i.detail}<textarea value={note} onChange={e=>write(e.target.value)} maxLength="480" placeholder={i.tip[topic]} /></label>
 <a className="cta" target="_blank" rel="noreferrer" href={wa+encodeURIComponent(message)}>Abrir WhatsApp <span>↗</span></a></div></section>
 <section id="regiao"><small>Onde encontrar</small><h2>Centro de Taubaté</h2><address>{i.address}</address><a href={i.maps} target="_blank" rel="noreferrer">Abrir localização ↗</a></section>
 <section id="duvidas" className="split"><h2>Dúvidas</h2><div>{[['Como saber o valor?','Descreva o pedido e pergunte quais custos estão incluídos na proposta antes de confirmar.'],['Estou com a porta trancada. O que informar?','Explique se a chave está perdida, quebrada ou presa e informe seu bairro. Confirme o tempo de chegada por telefone.'],['Como confirmar o horário?','Ligue para '+i.phone+' ou aguarde a confirmação pelo WhatsApp. O envio da mensagem não reserva horário.']].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section id="contato"><small>Fale com a New Chaveiro</small><h2>{i.phone}</h2><div><a className="cta" href={phone}>Ligar agora ↗</a><a href={wa+encodeURIComponent('Olá, gostaria de consultar disponibilidade em Taubaté.')}>WhatsApp ↗</a></div><p>Prévia independente · Imagens ilustrativas</p></section></main>}
