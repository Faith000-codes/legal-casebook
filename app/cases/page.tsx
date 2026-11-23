import { redirect } from "next/navigation";
import { getUserId } from "../../session";
import { prisma } from "../../db";
import { logout, createCase } from "../actions";

export default async function CasesPage()
 {  const userId = await getUserId(); 
   if (!userId) redirect("/login");
  const cases = await
prisma.case.findMany({   
   where: { ownerId: userId },   
   orderBy: { createdAt: "desc" },  });
  return (   
   <main className="mx-auto max-w-2xl p-8">     
    <div className="mb-6 flex items-center justify-between">        
     <h1 className="text-2xl font-bold">My cases</h1>        
     <form action={logout}>          
      <button className="rounded border px-3 py-1">
        Log out
        </button>        
        </form>      
        </div>
<form action="/search" 
className="mb-6 flex gap-2">
        <input name="q" placeholder="Search cases, documents, citations, events" className="flex-1 rounded border p-2" required />
        <button className="rounded bg-black px-4 text-white">
          Search
          </button>
      </form>
      <form action={createCase} 
className="mb-8 flex flex-col gap-3 rounded border p-4">        
<h2 className="font-semibold">New case</h2>        
<input 
name="title" 
placeholder="Case title" 
className="rounded border p-2" 
required />        
<textarea 
name="description" 
placeholder="Short 
description (optional)" 
className="rounded border p-2" />        
<button className="rounded bg-black p-2 text-white">
  Create case
  </button>     
   </form>
      {cases.length === 0 ? (        
  <p>No cases yet.</p>     
 ) : (        
 <ul className="flex flex-col gap-2">          
 {cases.map((c) => (            
  <li key={c.id} className="rounded border p-3">              
  <a href={`/cases/${c.id}`} 
  className="font-semibold underline">                
  {c.title}            
  </a>              
  {c.description && <p 
  className="text-sm">{c.description}</p>}            
  </li>          
  ))}        
  </ul>     
   )}    
   </main>  
   );}