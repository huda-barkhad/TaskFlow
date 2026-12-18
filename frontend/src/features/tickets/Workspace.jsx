'use client'
import {useState} from 'react'
import {request} from '../../lib/api.mjs'
import {matches,dollars} from '../../lib/display.mjs'
const {name,domain,heading,blurb,cta,fields,question}={
  "name": "SupportAI",
  "domain": "tickets",
  "heading": "Support inbox",
  "blurb": "Triage incoming issues, assign ownership and resolve customer requests.",
  "color": "#2056ab",
  "cta": "Open ticket",
  "question": "Which urgent tickets need an owner?",
  "fields": {
    "title": "Cannot export report",
    "priority": [
      "Normal",
      "Urgent",
      "Low"
    ],
    "owner": "Unassigned",
    "text": "Export stops on the last page."
  }
}
const defaults=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,Array.isArray(v)?v[0]:(k==='owner'?'Unassigned':'')]))
export default function Workspace(){
 const [key,setKey]=useState(''), [data,setData]=useState(null),[form,setForm]=useState(defaults)
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[filter,setFilter]=useState('')
 const [answer,setAnswer]=useState(null),[query,setQuery]=useState('')
 async function run(fn){
 setError('');setBusy(true)
 try{await fn()}catch(e){setError(e.message)}finally{setBusy(false)}
 }
 function save(method,input){
 return run(async()=>{setData(await request(key,domain,method,input));setForm(defaults);setAnswer(null)})
 }
 function ask(){
 return run(async()=>{setAnswer(null);setAnswer(await request(key,'ask','POST',{question:query}))})
 }
 
 return <main>
 <nav><strong><i>{name[0]}</i>{name}</strong>{data?<><span>{data.workspace} · {data.role}</span><button className="quiet" disabled={busy} onClick={()=>location.reload()}>Sign out</button></>:<span>Workspace access</span>}</nav>
 <header><small>Help desk / Queue</small><h1>{heading}</h1><p>{blurb}</p></header>
 {error&&<p role="alert">{error}</p>}
 {!data?<form className="panel login" onSubmit={e=>{e.preventDefault();run(async()=>setData(await request(key,domain)))}}>
 <h2>Open your workspace</h2><label>Workspace key<input type="password" required value={key} onChange={e=>setKey(e.target.value)} placeholder="Paste your access key"/></label>
 <button disabled={busy}>Continue →</button><p>Ask your workspace administrator for a key. It stays in memory until you refresh.</p></form>:<>
 <section className="stats">{Object.entries(data.metrics).map(([k,v])=><article key={k}><small>{k}</small><b>{v}</b></article>)}</section>
 <section className="grid"><div>
 <section className="panel"><h2>{heading} · {data.rows.length}</h2><input aria-label="Filter records" placeholder="Filter tickets…" value={filter} onChange={e=>setFilter(e.target.value)}/>
 {!data.rows.length&&<p>No tickets yet. {data.role==='admin'?'Use the form to add the first one.':'An admin can add records.'}</p>}
 {data.rows.filter(r=>matches(r,filter)).map(r=><article className="row" key={r.id}><small>#{r.id} · {r.created} UTC</small><h3>{r.title}</h3>
 <b>{r.priority} · {r.status}</b><p>{r.text}</p>
 {data.role==='admin'?<form onSubmit={e=>{e.preventDefault();save('PATCH',{id:r.id,...Object.fromEntries(new FormData(e.target))})}}><input aria-label="Assigned agent" name="owner" required defaultValue={r.owner}/><select aria-label="Ticket status" name="status" defaultValue={r.status}>{['Open','In progress','Resolved'].map(s=><option key={s}>{s}</option>)}</select><button disabled={busy}>Update ticket</button></form>:<p>{r.owner}</p>}
 </article>)}</section>
 
 <section className="panel"><h2>Reply assistant</h2>
 <p>Asking AI sends your question and selected workspace data to OpenRouter. Review answers before using them.</p>
 <textarea aria-label="Question" placeholder={question} value={query} onChange={e=>setQuery(e.target.value)}/>
 <button disabled={busy||!query.trim()} onClick={ask}>Ask assistant</button>
 
 {answer&&<div aria-live="polite"><p>{answer.answer}</p>{answer.sources?.map(s=><blockquote key={s.ref}>[{s.ref}] {s.label}</blockquote>)}</div>}</section></div>
 {data.role==='admin'&&<form className="panel" onSubmit={e=>{e.preventDefault();save('POST',form)}}><h2>{cta}</h2>
 
 {Object.entries(fields).map(([k,v])=>{
 const props={required:true,value:form[k],onChange:e=>setForm({...form,[k]:e.target.value})}
 return <label key={k}>{k}{['amount','price'].includes(k)?' (USD)':''}
 {Array.isArray(v)?<select {...props}>{v.map(x=><option key={x}>{x}</option>)}</select>:k==='text'?<textarea {...props} placeholder={v}/>:<input {...props} placeholder={v}/>}</label>
 })}
 <button disabled={busy}>{busy?'Working…':cta}</button></form>}</section></>}
 </main>
}
