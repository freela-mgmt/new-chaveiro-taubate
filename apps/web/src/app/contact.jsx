import {useState,useEffect} from 'react'
import i from './info.json'
export const path='/'+i.slug+'/',tel='tel:+'+i.number
export function useMotion(){
 const [status,update]=useState('loading')
 useEffect(()=>{
 const m=matchMedia('(prefers-reduced-motion: reduce)'),sync=()=>update(m.matches||navigator.connection?.saveData?'reduced':'play')
 sync();m.addEventListener('change',sync);return()=>m.removeEventListener('change',sync)
 },[])
 useEffect(()=>{
 const videos=[...document.querySelectorAll('video')]
 const watch=new IntersectionObserver(items=>items.forEach(({isIntersecting,target})=>{
 if(status==='play'&&isIntersecting)target.play().catch(()=>{});else target.pause()
 }))
 videos.forEach(v=>{if(status!=='play')v.pause();watch.observe(v)})
 return()=>watch.disconnect()
 },[status])
 const playing=status==='play'
 return [status,<button type="button" className="pause" onClick={()=>update(playing?'paused':'play')} aria-label={(playing?'Pausar':'Retomar')+' movimento'}><span aria-hidden>{playing?'Ⅱ':'▶'}</span> {playing?'Pausar':'Retomar'}</button>]
}
export function Request({choice,select,field='Bairro',example='Seu bairro'}){
 const [who,setWho]=useState(''),[what,setWhat]=useState('')
 const message='Olá, '+i.brand+'! Gostaria de consultar atendimento. Assunto: '+i.topics[choice]+'.'+(who.trim()?' '+field+': '+who.trim()+'.':'')+(what.trim()?' '+what.trim():'')
 return <div className="request"><label>Assunto<select value={choice} onChange={e=>select(Number(e.target.value))}>{i.topics.map((t,j)=><option key={t} value={j}>{t}</option>)}</select></label><label>{field}<input placeholder={example} maxLength={80} value={who} onChange={e=>setWho(e.target.value)}/></label><label>{i.detail}<textarea placeholder={i.tip[choice]} value={what} maxLength={460} onChange={e=>setWhat(e.target.value)}/></label><a className="action" href={'https://wa.me/'+i.number+'?text='+encodeURIComponent(message)} target="_blank" rel="noreferrer">Abrir WhatsApp ↗</a><small>Revise a mensagem antes de enviar.</small></div>
}
