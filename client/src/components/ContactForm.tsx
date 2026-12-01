import {useState,type FormEvent} from "react";
import {submitContactMessage} from "../lib/api";
import "./forms.css";
const empty={name:"",email:"",phone:"",subject:"",message:""};
export default function ContactForm(){
 const [form,setForm]=useState(empty);const [busy,setBusy]=useState(false);const [notice,setNotice]=useState("");
 const change=(k:keyof typeof empty,v:string)=>setForm(p=>({...p,[k]:v}));
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;setBusy(true);setNotice("");
  try{const r=await submitContactMessage(form);setNotice(r.message);setForm(empty);}catch(err){setNotice(err instanceof Error?err.message:"Could not send message.");}finally{setBusy(false);}}
 return <form className="loqo-form" onSubmit={submit}><div className="loqo-form-grid">
  <label>Name *<input value={form.name} onChange={e=>change("name",e.target.value)} required minLength={2}/></label>
  <label>Email *<input type="email" value={form.email} onChange={e=>change("email",e.target.value)} required/></label>
  <label>Phone<input type="tel" value={form.phone} onChange={e=>change("phone",e.target.value)}/></label>
  <label>Subject *<input value={form.subject} onChange={e=>change("subject",e.target.value)} required minLength={3}/></label>
  <label className="loqo-form-full">Message *<textarea value={form.message} onChange={e=>change("message",e.target.value)} required minLength={10} rows={6}/></label>
 </div>{notice&&<p role="status">{notice}</p>}<button disabled={busy} aria-busy={busy}>{busy?"Sending...":"Send Message"}</button></form>;
}
