import { memo, useState, type ReactNode } from 'react'
import { MathText } from '../MathText'
import { StudyTerms } from '../StudyTerms'
import { Explanation } from './Explanation'
import { Plot } from './Plot'
import { useArgandScreen } from './useArgandScreen'
import {
  add, direction, editable, hasProbe, initial, label, names, operations, p, probe, rayDirection,
  scale, sections, type Key, type Mode, type Operation, type Point, type State, type T,
} from './model'
import { fmt, pi } from './format'
import { formula, readout } from './readout'
import './argand.css'

type Props = { s: State; t: T; update: (values: Partial<State>) => void }
const MathLine = memo(function MathLine({ value }: { value: string }) {
  return <span className="ag-expression"><MathText value={'$'+value+'$'} /></span>
})

function ScreenIcon({ exit = false }: { exit?: boolean }) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={exit ? 'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6' : 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'} />
  </svg>
}
function Coordinate({ value, name, onChange, t }: {
  value: number; name: string; onChange: (next: number)=>void; t: T
}) {
  const [draft,set] = useState<string>()
  const valid = (v:string) => /^[-+]?(\d+\.?\d{0,2}|\.\d{1,2})$/.test(v) && Math.abs(Number(v)) <= 30
  const error = draft !== undefined && !valid(draft)
  return <span>
    <input type="text" inputMode="text" aria-label={name} value={draft ?? fmt(value)} aria-invalid={error}
      onFocus={event => event.currentTarget.select()}
      onChange={event => {
        const text = event.target.value.replace('−','-')
        set(text)
        if (valid(text)) onChange(Number(text))
      }} onBlur={()=>set(undefined)} onKeyDown={e=>{
        if (e.key === 'Enter' || e.key === 'Escape') e.currentTarget.blur()
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault()
          const next = Math.round((value + (e.key==='ArrowUp' ? 0.5 : -0.5))*100)/100
          if (Math.abs(next)<=30) { set(undefined); onChange(next) }
        }
      }}/>
    {error && <small role="alert">{t('−30 to 30, up to 2 decimals', '−30 到 30，最多两位小数')}</small>}
  </span>
}
function Controls({ s,t,update,full }: Props & { full:boolean }) {
  const { mode } = s
  function slider(key: 'radius'|'angle'|'constant'|'linear'|'real', title:string, name:string, min:number,max:number,step:number) {
    return <div className="ag-slider">
      <span>{title}<MathLine value={name+'='+(key==='angle'?pi(s.angle):fmt(s[key]))}/></span>
      <div className="ag-track">
        {full && <button aria-label={t('Decrease ', '减小')+title} disabled={s[key]<=min}
          onClick={()=>update({[key]:s[key]-step})}>−</button>}
        <input type="range" min={min} max={max} step={step} value={s[key]} aria-label={title}
          aria-valuetext={fmt(s[key])+(key==='angle'?'°':'')} onChange={e=>update({[key]:Number(e.currentTarget.value)})}/>
        {full && <button aria-label={t('Increase ', '增大')+title} disabled={s[key]>=max}
          onClick={()=>update({[key]:s[key]+step})}>+</button>}
      </div>
    </div>
  }
  const toggle = (key: 'arc'|'lower'|'edge'|'bounds'|'reverse', text:ReactNode) =>
    <label className="ag-check"><input type="checkbox" checked={s[key]} onChange={e=>update({[key]:e.target.checked})}/>{text}</label>
  const keys = editable(s)
  return <>
    {(mode === 'circle' || mode === 'bisector') && <div className="ag-relations" role="group" aria-label={t('Relation','比较关系')}>
      {(['<','≤','=','≥','>'] as const).map(rel=><button key={rel} aria-pressed={s.relation===rel}
        onClick={()=>update({relation:rel})}>{rel}</button>)}</div>}
    {['circle','intersection','sector'].includes(mode) && slider('radius',t('Radius','Radius · 半径'),'r',0,6,0.25)}
    {['sector','ray','intersection'].includes(mode) && slider('angle',t('Angle','Angle · 角度'),'\\theta',mode==='sector'?15:-165,180,15)}
    {(mode==='ray' || mode==='intersection') && toggle('reverse',t('Reverse the difference','交换相减顺序，反转射线'))}
    {mode==='sector' && <div className="ag-toggles">
      {toggle('lower',t('Lower edge','含下边'))}{toggle('edge',t('Upper edge','含上边'))}{toggle('arc',t('Arc','含圆弧'))}
    </div>}
    {mode==='circle' && s.relation==='=' && toggle('bounds',t('Modulus limits & tangents','显示圆周上模的极值和切线'))}
    {mode==='quadratic' && <>
      {slider('linear',t('Linear coefficient','一次项系数'),'b',-6,6,0.5)}
      {slider('constant',t('Constant term','常数项'),'c',-6,10,0.25)}
    </>}
    {mode==='cubic' && slider('real',t('Real root','实根'),'r',-5,5,0.5)}
    {mode==='cube' && slider('constant',t('Real constant','实常数'),'k',-8,8,1)}
    {!!keys.length && <div className="ag-coords">
      <div className="ag-row ag-label"><span/><span>{t('Real','实部')} · Re</span><span>{t('Imaginary','虚部')} · Im</span></div>
      {keys.map(key=>{
        const id = label(s,key)
        return <div className={'ag-row ag-'+key} key={key}>
          <span><i/>{id}</span>
          {(['x','y'] as const).map(axis=><Coordinate key={axis} name={(axis==='x'?'Re':'Im')+'('+id+')'}
             value={s[key][axis]} t={t} onChange={next=>update({[key]:{...s[key],[axis]:next}})}/>)}
        </div>
      })}
    </div>}
  </>
}

function TryIt({ s,t,update }: Props) {
  const {a,b,mode,radius:r} = s
  const presets:Record<Mode,[string,Partial<State>][]> = {
    circle:[[t('On the boundary','移到边界'),{z:add(a,p(r))}],[t('At the centre','移到圆心'),{z:a}],
      [t('Find extrema','看圆周极值'),{a:p(3,2),radius:2,relation:'=',bounds:true,z:p(3,0)}]],
    bisector:[[t('Midpoint','移到中点'),{z:scale(add(a,b),0.5)}],[t('Vertical line','竖直分界线'),{a:p(1),b:p(5),z:p(3,1)}]],
    ray:[[t('Along the ray','移到射线'),{z:add(a,scale(rayDirection(s),2))}],[t('At the endpoint','移到端点'),{z:a}]],
    intersection:[[t('Two points','两个交点'),{b:p(-4),a:p(0),angle:0,reverse:false,radius:2}],
      [t('Tangent','相切'),{b:p(-4,2),a:p(0),angle:0,reverse:false,radius:2}],
      [t('Behind the ray','反向延长线'),{b:p(4),a:p(0),angle:0,reverse:false,radius:2}]],
    sector:[[t('Vertex','顶点'),{z:a}],[t('Lower end','下端点'),{z:add(a,p(r))}],
      [t('Upper end','上端点'),{z:add(a,scale(direction(s.angle),r))}]],
    quadratic:[[t('Two real roots','两个实根'),{linear:-2,constant:-3}],[t('Repeated root','重根'),{linear:-2,constant:1}],
      [t('Non-real pair','非实共轭根'),{linear:-2,constant:5}]],
    cubic:[['u = 2 + i',{z:p(2,1),real:-1}],['u = −1 + 2i',{z:p(-1,2),real:3}]],
    cube:[['k = 1',{constant:1}],['k = 8',{constant:8}],['k = −8',{constant:-8}]],
    square:[['w = −7 + 24i',{z:p(-7,24)}],['w = −9',{z:p(-9)}],['w = 0',{z:p(0)}]],
    number:[['z = 0',{z:p(0)}],['z = −2',{z:p(-2)}],[t('Quarter turn','旋转 90°'),{z:p(3,2),operation:'multiply',b:p(0,1)}]],
  }
  return <div className="ag-try"><strong>{t('Try','试一试')}</strong>
    {presets[mode].map(([text,patch])=><button key={text} onClick={()=>update(patch)}>{text}</button>)}
  </div>
}

function Result({s,t}:{s:State;t:T}) {
  const values = readout(s,t)
  const { inside,angular,radial } = probe(s)
  return <div className="ag-result" role="status">
    {hasProbe(s.mode) && <strong className={inside?'yes':'no'}>{inside?t('✓ Satisfies','✓ 满足条件'):t('× Not satisfied','× 不满足')}</strong>}
    {s.mode==='intersection' && <strong>{t(values.length===1?'1 solution':values.length+' solutions',values.length+' 个解')}</strong>}
    {s.mode==='number' && !values.length && <strong className="no">{t('Division by zero is undefined.','除数为零，商无定义。')}</strong>}
    {values.map((v,i)=><span key={i}>{s.mode==='sector' && ((i?angular:radial)?'✓ ':'× ')}<MathLine value={v}/></span>)}
  </div>
}

export function ArgandLab({t,backHref,onToggleLanguage}:{t:T;backHref?:string;onToggleLanguage:()=>void}) {
  const { lab,button,full,enter,leave,canExpand } = useArgandScreen()
  const [reading,setReading] = useState(false)
  const [mode,select] = useState<Mode>('circle')
  const [scenes,save] = useState<Partial<Record<Mode,State>>>({})
  const [reveal,shade] = useState(true)
  const [lastEquation,rememberEquation] = useState<Mode>('square')
  const [lastLocus,rememberLocus] = useState<Mode>('circle')
  const s = scenes[mode] ?? initial(mode)
  const update = (patch:Partial<State>)=>save(prev=>({...prev,[mode]:{...(prev[mode]??initial(mode)),...patch}}))
  const section = sections.find(group=>group.modes.some(m=>m===mode))!
  const change = (next:Mode)=>{
    if (next===mode) return
    if (mode!=='number') (section===sections[1] ? rememberEquation : rememberLocus)(mode)
    select(next)
    setReading(false)
    shade(true)
  }
  const reset = ()=>{ update(initial(mode)); shade(true) }
  const move = (key:Key,q:Point) => update({[key]:q})
  const canShade = mode==='sector' || ((mode==='circle'||mode==='bisector') && s.relation!=='=')
  const pages = mode==='number'?'273–282':section===sections[1]?'283–288':'288–296'
  const reason = <div className="ag-reason">
    <div className="ag-top">{!full && <h2>{t('Reading the diagram','看图理解')}</h2>}
      <small>{mode==='cube'?t('Textbook extension','教材补充'):'9709 · §3.9'} · {section.name[0]} · pp. {pages}</small></div>
    <div className="ag-steps"><Explanation s={s} t={t}/></div>
  </div>
  return <div ref={lab} className={'argand'+(full?' ag-full':'')}>
    <div className="ag-crumb">
      <a href={backHref ?? '#math-lab'}>← {backHref?t('Back','返回'):t('Math Lab','数学实验室')}</a>
      <span>P3</span><span>{t('Chapter 11 · Complex numbers','第 11 章 · Complex numbers')}</span>
    </div>
    <div className="ag-heading">
      <h1>Argand diagram</h1>
      <div className="ag-tabs">
        {sections.map((group,i)=><button key={i} aria-pressed={section===group}
          onClick={()=>change(i===0?'number':i===1?lastEquation:lastLocus)}>
          <small>{group.name[0]}</small>
          <StudyTerms passive english={group.name[1]}>{t(group.name[1],group.name[2])}</StudyTerms>
        </button>)}
      </div>
      <div className="ag-screen-actions">
        {full && <button onClick={onToggleLanguage}>{t('中文','English')}</button>}
        {canExpand && <button className="ag-screen-button button" onClick={enter}>
          <ScreenIcon/>{t('Fullscreen','全屏')}</button>}
        <button ref={button} className={'ag-screen-button'+(canExpand?'':' button')} onClick={()=>{
          setReading(false)
          if (full) leave()
          else void enter()
        }}>
          <ScreenIcon exit={full}/>{canExpand?t('Exit board','退出大屏'):full?t('Exit fullscreen','退出全屏'):t('Fullscreen','全屏')}
        </button>
      </div>
    </div>
    <div className="ag-sub">
      {mode==='number' ? (Object.keys(operations) as Operation[]).map(op=>
        <button key={op} aria-pressed={op===s.operation} onClick={()=>{update({operation:op});setReading(false)}}>{t(...operations[op])}</button>) :
        section.modes.map(m=><button key={m} aria-pressed={m===mode} onClick={()=>change(m)}>{t(...names[m])}</button>)}
    </div>
    <div className="ag-space">
      <div className="ag-stage">
        <div className="ag-bar">
          <div className="ag-formula">{formula(s).map((v,i)=><MathLine key={i} value={v}/>)}</div>
          {canShade && <button className="ag-shade" aria-pressed={reveal} onClick={()=>shade(!reveal)}>
            <i/>{reveal?t('Hide shading','隐藏阴影'):t('Show shading','显示阴影')}</button>}
        </div>
        <Plot key={mode} s={s} t={t} move={move} reveal={reveal} full={full}/>
        <Result s={s} t={t}/>
      </div>
      <div className="ag-tools">
        <div className="ag-top">
          {full ? <div className="ag-switch">
            <button aria-pressed={!reading} onClick={()=>setReading(false)}>{t('Controls','操作')}</button>
            <button aria-pressed={reading} onClick={()=>setReading(true)}>{t('Explanation','看图理解')}</button>
          </div> : <h2>{t(...(mode==='number'?operations[s.operation]:names[mode]))}</h2>}
          <button className="ag-reset" onClick={reset}>↺ {t('Reset','重置')}</button>
        </div>
        {full && reading ? reason : <>
          <p className="ag-hint">{editable(s).length?
            t('Drag a coloured point or edit its coordinates.', '拖动带光圈的点，或直接修改坐标。'):
            t('Move the slider and watch the roots.', '移动滑块，观察根的位置。')}</p>
          <Controls s={s} t={t} update={update} full={full}/>
          <TryIt s={s} t={t} update={update}/>
        </>}
      </div>
    </div>
    {!full && reason}
    <div className="ag-links">
      <a href={import.meta.env.BASE_URL+'study-notes/p3-chapters-1-11.pdf#page='+(mode==='number'?65:section===sections[1]?67:mode==='sector'?69:68)} target="_blank" rel="noreferrer">{t('Chapter 11 notes','第 11 章讲义')} ↗</a>
      <a href="#foundation/p3/11">{t('Practise complex numbers','第 11 章练习')} →</a>
    </div>
  </div>
}
