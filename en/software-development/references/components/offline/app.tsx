import {createRoot} from 'react-dom/client'
import {useState} from 'react'
import {Commands} from './examples/commands'
import {Notifications, Save} from './examples/notice'
import {Details} from './examples/popover'
import {Gallery} from './examples/carousel'
import {Count} from './examples/metric'
import {Readings} from './examples/table'
import {Period} from './examples/calendar'
import {Queue} from './examples/sortable'
import {PickImages} from './examples/dropzone'
import {Verification} from './examples/otp'
import './examples/theme.css'
const rows=[{id:'a',volume:32},{id:'b',volume:8},{id:'c',volume:127}]
function Test() {
 const [result,setResult]=useState('')
 const [fail,setFail]=useState(false)
 const [val,setVal]=useState<number|null>(0)
 function save(){return new Promise<void>((ok,no)=>setTimeout(()=>fail?no(Error()):ok(),250))}
 return <main className="reuse-demo">
  <section><Commands run={setResult}/><output id="res">{result}</output></section>
  <Notifications/><section><Save save={save}/><button onClick={()=>setFail(true)}>Simulate failure</button></section>
  <section style={{textAlign:'right'}}><Details/></section>
  <section id="metric"><Count value={val}/><button onClick={()=>setVal(12345)}>Increase</button><button onClick={()=>setVal(null)}>Clear</button></section>
  <Gallery titles={['A','B','C']}/>
  <Readings data={rows}/>
  <Period start={new Date(2026,0,3)}/>
  <Queue/>
  <section><PickImages/></section>
  <section><Verification verify={()=>setResult('Submitted')} pending={false}/></section>
 </main>
}
createRoot(document.getElementById('root')!).render(<Test/>)
