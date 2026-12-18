import {db} from '../../database/connection.mjs'
const decode=r=>({...JSON.parse(r.payload),id:r.id,created:r.created})
export const list=tenant=>db.prepare('SELECT * FROM tickets WHERE tenant=? ORDER BY id DESC').all(tenant).map(decode)
export function insert(tenant,data){
 const {lastInsertRowid:id}=db.prepare('INSERT INTO tickets(tenant,payload) VALUES(?,?)').run(tenant,JSON.stringify(data))
 
 return id
}

export function update(tenant,row){
 db.prepare('UPDATE tickets SET payload=? WHERE id=? AND tenant=?').run(JSON.stringify(row),row.id,tenant)
}
