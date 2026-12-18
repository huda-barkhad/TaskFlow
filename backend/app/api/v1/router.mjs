import {authenticate,check,text} from '../../core/security.mjs'
import * as service from '../../modules/tickets/service.mjs'
import * as assistant from '../../ai/services/assistant.mjs'
export async function route(req){
 const user=authenticate(req.headers.authorization)
 let size=0,parts=[]
 for await(const chunk of req){
 size+=chunk.length
 check(size<=3000000,413,'Request too large')
 parts.push(chunk)
 }
 let input={}
 if(size){
 try{input=JSON.parse(Buffer.concat(parts).toString())}catch{check(false)}
 check(input && typeof input==='object' && !Array.isArray(input))
 }
 switch(req.method+' '+req.url){
 case 'GET /api/v1/tickets':return service.snapshot(user)
 case 'POST /api/v1/tickets':service.add(user,input);return service.snapshot(user)
 case 'PATCH /api/v1/tickets':service.change(user,input);return service.snapshot(user)
 
 
 case 'POST /api/v1/ask':return assistant.ask(user,input)
 default:check(false,404,'Unknown endpoint')
 }
}
