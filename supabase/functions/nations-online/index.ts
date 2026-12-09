import {action,view,nameOf,fail} from "./engine.ts";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Cache-Control":"no-store","Content-Type":"application/json"};
const resp=(obj,status=200)=>new Response(JSON.stringify(obj),{status,headers:cors});
const base=Deno.env.get("SUPABASE_URL")+"/rest/v1/edgy_nations_rooms";
const key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")||"";
const headers={apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json",Prefer:"return=representation"};
async function db(query="",method="GET",body){let r=await fetch(base+query,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});if(!r.ok){if(r.status===409)fail("Conflito, tenta novamente.",409);throw Error("DB "+r.status)}return r.json()}
const hex=b=>Array.from(b,v=>v.toString(16).padStart(2,"0")).join("");
const hash=async t=>hex(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t))));
Deno.serve(async req=>{if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});if(req.method!=="POST")return resp({error:"POST only"},405);try{
if(!key)throw Error("missing config");let body=await req.text();if(body.length>4096)fail("Pedido demasiado grande.",413);let x=JSON.parse(body),token=x.token;if(typeof token!=="string"||! /^[a-f0-9]{64}$/.test(token))fail("Sessão inválida.",401);let digest=await hash(token);
if(x.op==="create"){let max=Number(x.max);if(!Number.isInteger(max)||max<2||max>6)fail("Escolhe 2–6 lugares.");let code=hex(crypto.getRandomValues(new Uint8Array(5))).toUpperCase(),s={status:"lobby",max,players:[{name:nameOf(x.name),hash:digest}]};let rows=await db("","POST",{code,state:s});return resp(view(s,0,rows[0].revision,code))}
let code=String(x.code??"").toUpperCase();if(!/^[A-F0-9]{10}$/.test(code))fail("Código inválido.");let q="?code=eq."+code;let rows=await db(q+"&select=code,revision,state,updated_at");if(!rows.length)fail("Sala não encontrada.",404);let row=rows[0],s=row.state,p=s.players.findIndex(m=>m.hash===digest);if(Date.now()-Date.parse(row.updated_at)>48*3600*1000)fail("Sala expirada.",410);
if(x.op==="join"&&p<0){if(s.status!=="lobby"||s.players.length>=s.max)fail("Sala cheia ou já iniciada.",409);s.players.push({name:nameOf(x.name),hash:digest});p=s.players.length-1}
else{if(p<0)fail("Não pertences a esta sala.",403);if(x.op==="read"||x.op==="join")return resp(view(s,p,row.revision,code));if(x.revision!==row.revision)fail("O jogo mudou. Atualiza e tenta novamente.",409);action(s,p,x)}
let result=await db(q+"&revision=eq."+row.revision,"PATCH",{revision:row.revision+1,state:s,updated_at:new Date().toISOString()});if(result.length!==1)fail("Outro jogador atualizou a sala. Tenta novamente.",409);return resp(view(s,p,result[0].revision,code))
}catch(e){return resp({error:e.status?e.message:"Erro no servidor."},e.status||500)}});
