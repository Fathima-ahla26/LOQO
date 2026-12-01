import {useState, type FormEvent} from "react";
import {submitQuotation} from "../lib/api";
import "./forms.css";
const blank={name:"",email:"",phone:"",projectType:"Other",budgetRange:"",projectDetails:""};
export default function QuotationForm(){
 const [form,setForm]=useState(blank); const [busy,setBusy]=useState(false); const [success,setSuccess]=useState(""); const [error,setError]=useState("");
 const change=(key:keyof typeof blank,value:string)=>setForm(prev=>({...prev,[key]:value}));
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;setBusy(true);setSuccess("");setError("");
  try{const r=await submitQuotation(form);setSuccess(r.message);setForm(blank);}catch(err){setError(err instanceof Error?err.message:"Could not send request.");}finally{setBusy(false);}}
 return <form className="loqo-form" onSubmit={submit}>
  <div className="loqo-form-grid">
   <label>Name *<input value={form.name} onChange={e=>change("name",e.target.value)} required minLength={2} maxLength={100} autoComplete="name"/></label>
   <label>Email *<input type="email" value={form.email} onChange={e=>change("email",e.target.value)} required maxLength={254} autoComplete="email"/></label>
   <label>Phone<input type="tel" value={form.phone} onChange={e=>change("phone",e.target.value)} maxLength={30} autoComplete="tel"/></label>
   <label>Project Type *<select value={form.projectType} onChange={e=>change("projectType",e.target.value)} required>{["Web Development","Mobile Apps","Custom Software","POS System","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
   <label className="loqo-form-full">Budget Range<select value={form.budgetRange} onChange={e=>change("budgetRange",e.target.value)}><option value="">Select budget range (optional)</option>{["Under LKR 50,000","LKR 50,000 - 150,000","LKR 150,000 - 500,000","Above LKR 500,000"].map(x=><option key={x}>{x}</option>)}</select></label>
   <label className="loqo-form-full">Project Details *<textarea value={form.projectDetails} onChange={e=>change("projectDetails",e.target.value)} required minLength={10} maxLength={5000} rows={6} placeholder="Describe your requirements, timeline and features..."/></label>
  </div>
  {success&&<p className="form-success" role="status">{success}</p>}{error&&<p className="form-error" role="alert">{error}</p>}
  <button type="submit" disabled={busy} aria-busy={busy}>{busy?"Sending request...":"Request Quotation"}</button>
 </form>;
}
