import {authorize,check,text} from '../../core/security.mjs'
import {transaction} from '../../database/connection.mjs'
import * as repo from './repository.mjs'

export function validate(input){
 const title=text(input.title)
 check(['Urgent','Normal','Low'].includes(input.priority))
 return {title,priority:input.priority,owner:text(input.owner),text:text(input.text,4000),status:'Open'}
}
export function add(user,input){
 authorize(user)
 return transaction(()=>repo.insert(user.tenant,validate(input)))
}
export function change(user,input){
 authorize(user)
 return transaction(()=>{
  const row=repo.list(user.tenant).find(r=>r.id===input.id)
  check(row,404,'Record not found')
  check(['Open','In progress','Resolved'].includes(input.status))
  row.status=input.status
  row.owner=text(input.owner)
  repo.update(user.tenant,row)
 })
}

export function snapshot(user){
 const rows=repo.list(user.tenant)
 const active=rows.filter(r=>r.status!=='Resolved')
 const metrics={active:active.length,urgent:active.filter(r=>r.priority==='Urgent').length,unassigned:active.filter(r=>r.owner==='Unassigned').length,resolved:rows.length-active.length}
 return {rows,metrics,role:user.role,workspace:user.tenant}
}
