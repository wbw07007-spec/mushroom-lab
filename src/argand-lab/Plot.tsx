import { useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import {
  O, add, angleOf, circleRay, direction, distance, editable, extrema, fitPoints, hasOperand,
  inclusive, label, near, norm, normal, operate, p, rayDirection, roots, scale, sub, unit,
  type Key, type Point, type State, type T,
} from './model'
import { displaced, nearestHandle, snap } from './drag'

const green = '#16745c', orange = '#c5501b', blue = '#326794', ink = '#193b33'
const colors = { a: green, b: blue, z: orange }
const paper = '#fffef9'
const dashes = '7 5'
const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n))
function bounds(points: Point[], width: number, height: number) {
  const xs = points.map(q => q.x), ys = points.map(q => q.y)
  const x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys)
  const k = Math.min((width - 76) / Math.max(x2 - x1, 4), (height - 76) / Math.max(y2 - y1, 4), height / 5.6)
  return { x: (x1 + x2) / 2, y: (y1 + y2) / 2, k: Math.max(k, 0.01) }
}

type Props = { s: State; t: T; move: (key: Key, q: Point) => void; reveal: boolean; full: boolean }
type Gesture = {
  id: number; key?: Key; frame: ReturnType<typeof bounds>
  x: number; y: number; start: Point; last: Point; moved: boolean; pending?: number
}
export function Plot({ s, t, move, reveal, full }: Props) {
  const svg = useRef<SVGSVGElement>(null)
  const [{ width: w, height: h }, resize] = useState({width: 660, height: 450})
  const gesture = useRef<Gesture | null>(null)
  const [drag, setDrag] = useState<Gesture>()
  useLayoutEffect(() => {
    setDrag(undefined)
    return () => {
      if (gesture.current?.pending !== undefined) cancelAnimationFrame(gesture.current.pending)
      gesture.current = null
    }
  }, [full, s.operation])
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) => {
      if (contentRect.width > 100 && contentRect.height > 100) resize({ width: contentRect.width, height: contentRect.height })
    })
    observer.observe(svg.current!)
    return () => observer.disconnect()
  }, [])
  const { mode, a, b, z, radius: r } = s
  const frame = drag?.frame ?? bounds(fitPoints(s), w, h)
  const { k } = frame
  const X = (x: number) => w / 2 + (x - frame.x) * k
  const Y = (y: number) => h / 2 - (y - frame.y) * k
  const xy = (q: Point) => X(q.x) + ',' + Y(q.y)
  const size = 3 * Math.hypot(w,h) / k
  const hitRadius = full ? 28 : 22
  const pointerPosition = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    return p((e.clientX - rect.left - X(0)) / k, (Y(0) - e.clientY + rect.top) / k)
  }
  function startDrag(e: PointerEvent<SVGSVGElement>) {
    if (gesture.current || !e.isPrimary || e.button !== 0) return
    const key = nearestHandle(s, pointerPosition(e), hitRadius / k)
    if (!key && !editable(s).includes('z')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const start = s[key ?? 'z']
    gesture.current = { id:e.pointerId, key, frame, x:e.clientX, y:e.clientY, start, last:start, moved:false }
    if (key) setDrag(gesture.current)
  }
  function track(e: PointerEvent<SVGSVGElement>, final = false) {
    const g = gesture.current
    if (!g || g.id !== e.pointerId) return
    const dx = e.clientX - g.x, dy = e.clientY - g.y
    if (Math.hypot(dx, dy) >= 4) g.moved = true
    if (!g.key || !g.moved) return
    const key = g.key
    const q = displaced(g.start, dx, dy, g.frame.k)
    if (q.x === g.last.x && q.y === g.last.y && !final) return
    g.last = q
    if (final) move(key, q)
    else if (g.pending === undefined) {
      g.pending = requestAnimationFrame(() => {
        g.pending = undefined
        move(key, g.last)
      })
    }
  }
  function endDrag(e: PointerEvent<SVGSVGElement>) {
    const g = gesture.current
    if (!g || g.id !== e.pointerId) return
    if (g.pending !== undefined) cancelAnimationFrame(g.pending)
    if (e.type === 'pointerup') {
      track(e, true)
      if (!g.key && !g.moved) {
        const q = pointerPosition(e)
        move('z', p(snap(q.x), snap(q.y)))
      }
    }
    gesture.current = null
    setDrag(undefined)
  }
  const axes: ReactNode[] = [], lines: ReactNode[] = [], fills: ReactNode[] = []
  const ticks: {x:number; y:number; half:number}[] = []
  const step = [0.5,1,2,5,10,20,50,100,200,500,1000].find(n => k*n >= (full ? 48 : 31)) ?? 2000
  const tx = clamp(X(0) - 8, full ? 42 : 23, w - 8), ty = clamp(Y(0) + (full ? 23 : 18), 18, h - 6)
  for (let x = Math.ceil((frame.x - w / (2*k)) / step) * step; X(x) < w; x += step) {
    if (!x) continue
    ticks.push({x:X(x),y:ty-5,half:String(x).length*5})
    axes.push(<g key={'x'+x}><path d={'M'+X(x)+' 0V'+h}/>
      {X(x) > 14 && X(x) < w - 35 && <text x={X(x)} y={ty}>{x}</text>}</g>)
  }
  for (let y = Math.ceil((frame.y - h / (2*k)) / step) * step; Y(y) > 0; y += step) {
    if (!y) continue
    ticks.push({x:tx-String(y).length*5,y:Y(y),half:String(y).length*5})
    axes.push(<g key={'y'+y}><path d={'M0 '+Y(y)+'H'+w}/>
      {Y(y) > 24 && Y(y) < h-12 && <text x={tx} y={Y(y)+4} textAnchor="end">{y}</text>}</g>)
  }
  const line = (from: Point, to: Point, color = green, width = 2.8, dash?: string, arrow = false) => {
    const u = unit(sub(to, from))
    const len = Math.min(13/k, distance(from, to) * 0.45)
    const base = sub(to, scale(u,len))
    const wing = scale(normal(u),len*0.44)
    lines.push(<g key={lines.length}>
      <path d={'M'+xy(from)+'L'+xy(to)} stroke={color} strokeWidth={width} strokeDasharray={dash} fill="none" />
      {arrow && <polygon points={[to,add(base,wing),sub(base,wing)].map(xy).join(' ')} fill={color}/>}</g>)
  }
  const guide = (from: Point, to: Point, color = '#768b80') => line(from, to, color, 1.6, '4 4')
  const circle = (centre: Point, radius: number, closed = true) =>
    lines.push(<circle key={lines.length} cx={X(centre.x)} cy={Y(centre.y)} r={radius*k} stroke={green}
      strokeWidth={2.8} fill="none" strokeDasharray={closed ? undefined : dashes}/>)
  const arc = (centre: Point, radius: number, theta: number) => 'L' + xy(add(centre,p(radius))) +
    'A' + radius*k + ' ' + radius*k + ' 0 0 ' + (theta >= 0 ? 0 : 1) + ' ' +
    xy(add(centre, scale(direction(theta),radius)))
  const angleMark = (centre: Point, theta: number, radius: number) => {
    guide(centre,add(centre,p(radius*1.5)))
    if (theta && radius > 0) lines.push(<path key={lines.length} d={'M'+xy(centre)+arc(centre,radius,theta)+'Z'}
      stroke={orange} strokeWidth="1.5" fill={orange} fillOpacity=".12"/>)
  }
  const marks: { q: Point; name: string; color: string; key?: Key; open?: boolean }[] = []
  const mark = (q: Point, name: string, color: string, key?: Key, open = false) => {
    const overlap = marks.find(m => distance(q,m.q) < 1e-9)
    if (overlap) {
      if (name) overlap.name += (overlap.name ? ' = ' : '') + name
      overlap.open ||= open
    } else marks.push({q,name,color,key,open})
  }
  const keys = editable(s)
  for (const key of keys) {
    mark(s[key],label(s,key),colors[key],key, (key === 'a' && (mode === 'sector' || mode === 'ray'))
      || (key === 'b' && mode === 'intersection') || (mode === 'circle' && !r && key === 'a' && !inclusive(s.relation)))
  }
  if (mode === 'circle' || mode === 'intersection') {
    const closed = mode === 'intersection' || inclusive(s.relation)
    circle(a,r,closed)
    if (mode === 'circle') {
      if (reveal && s.relation !== '=') {
        const outside = s.relation === '>' || s.relation === '≥'
        const path = 'M'+xy(add(a,p(r)))+'a'+r*k+' '+r*k+' 0 1 0 '+(-2*r*k)+' 0a'+r*k+' '+r*k+' 0 1 0 '+(2*r*k)+' 0Z'
        fills.push(<path key="circle" fillRule="evenodd" d={(outside ? 'M0 0H'+w+'V'+h+'H0Z' : '')+path}/>)
      }
      guide(a,z,orange)
      if (s.bounds && s.relation === '=' && r > 0) {
        const { min,max,tangents } = extrema(a,r)
        line(O,max,blue,1.8)
        line(O,min,blue,1.8)
        mark(min,'min',blue)
        mark(max,'max',blue)
        if (near(norm(a),r)) {
          const tangent = scale(unit(normal(a)),size)
          guide(tangent,scale(tangent,-1),ink)
        }
        tangents.forEach((q,i) => {
          guide(O,q,ink)
          guide(a,q)
          mark(q,'T'+(i ? '₂' : '₁'),ink)
        })
      }
    }
  }
  if (mode === 'bisector') {
    guide(a,z,green)
    guide(b,z,blue)
    if (distance(a,b) === 0) {
      if (inclusive(s.relation) && reveal) fills.push(<rect key="all" width={w} height={h}/>)
    } else {
      const mid = scale(add(a,b),0.5), u = scale(unit(sub(b,a)),size)
      const start = add(mid,normal(u)), end = sub(mid,normal(u))
      const offset = s.relation === '>' || s.relation === '≥' ? u : scale(u,-1)
      if (reveal && s.relation !== '=') fills.push(<polygon key="half" points={[start,end,add(end,offset),add(start,offset)].map(xy).join(' ')}/>)
      line(start,end,green,2.8,inclusive(s.relation) ? undefined : dashes)
      guide(a,b)
    }
  }
  if (mode === 'ray' || mode === 'intersection') {
    const start = mode === 'ray' ? a : b
    const u = rayDirection(s)
    line(start,add(start,scale(u,size)),blue)
    const length = Math.min(128/k, (u.x > 0 ? w-X(start.x) : X(start.x))/(k*Math.abs(u.x)||1),
      (u.y > 0 ? Y(start.y) : h-Y(start.y))/(k*Math.abs(u.y)||1))
    line(start,add(start,scale(u,length*0.8)),blue,2.8,undefined,true)
    if (mode === 'ray') {
      // Orange measures the actual argument of the test point. The blue ray is the target.
      const from = s.reverse ? z : a, to = s.reverse ? a : z
      const v = sub(to,from)
      if (norm(v)) {
        const tip = add(from,scale(v,0.8))
        line(from,tip,orange,1.9,'4 4',true)
        guide(tip,to,orange)
        angleMark(from,angleOf(v)!*180/Math.PI,Math.min(36/k,norm(v)*0.42))
      }
    } else circleRay(s).points.forEach((q,i) => mark(q,i?'z₂':'z₁',orange))
  }
  if (mode === 'sector') {
    const end = add(a,scale(direction(s.angle),r)), start = add(a,p(r))
    if (r > 0) {
      const path = 'M'+xy(a)+arc(a,r,s.angle)
      if (reveal) fills.push(<path key="sector" d={path+'Z'}/>)
      lines.push(<path key="arc" d={'M'+xy(start)+arc(a,r,s.angle)} stroke={green} strokeDasharray={s.arc?undefined:dashes} strokeWidth={2.8} fill="none" />)
      line(a,start,green,2.8,s.lower?undefined:dashes)
      line(a,end,green,2.8,s.edge?undefined:dashes)
      mark(start,'',green,undefined,!(s.arc && s.lower))
      mark(end,'',green,undefined,!(s.arc && s.edge))
    }
    guide(a,z,orange)
  }
  if (mode === 'number') {
    const result = operate(z,b,s.operation)
    if (hasOperand(s.operation)) line(O,b,blue,2,undefined,true)
    if (s.operation === 'polar') {
      guide(p(z.x),z)
      guide(p(0,z.y),z)
      angleMark(O,(angleOf(z) ?? 0)*180/Math.PI,Math.min(norm(z)*0.48,40/k))
    }
    if (result && s.operation !== 'polar') {
      if (s.operation === 'conjugate') guide(z,result)
      if (s.operation === 'add' || s.operation === 'subtract') {
        guide(z,result,blue)
        guide(sub(result,z),result,orange)
        if (s.operation === 'subtract') guide(O,scale(b,-1),blue)
      }
      line(O,result,green,3,undefined,true)
      mark(result,({conjugate:'z*',add:'z + w',subtract:'z − w',multiply:'zw',divide:'q'})[s.operation],green)
    }
    line(O,z,orange,2.4,undefined,true)
  }
  const solutions = roots(s)
  if (mode === 'square' || mode === 'cube') {
    if (mode === 'cube' && s.constant !== 0) circle(O,norm(solutions[0]),false)
    solutions.forEach(q => line(O,q,green,2.1,undefined,true))
    if (mode === 'square') guide(O,z,orange)
  } else if (solutions[0]?.y) {
    guide(solutions[0],solutions[1])
  }
  solutions.forEach((q,i) => {
    if (mode === 'cubic') {
      if (i > 0) mark(q,q.y === 0 ? 'r' : 'u*',q.y === 0 ? blue : green)
    } else mark(q,['z₁','z₂','z₃'][i],i ? blue : green)
  })

  // Move labels into free space, keeping the mathematical points at their exact positions.
  const used = marks.map(({q}) => ({x:X(q.x),y:Y(q.y),half:10}))
  used.push({x:w-22,y:Y(0)-14,half:19},{x:X(0)+20,y:14,half:19})
  const labels = marks.map(({q,name,color},i) => {
    if (!name) return null
    const half = name.length * (full ? 6.5 : 5) + 6
    const options = [[1,-1],[1,1],[-1,-1],[-1,1],[0,-2],[0,2],[0,-3],[0,3]]
    const candidates = options.map(([dx,dy]) => ({
      x:clamp(X(q.x)+dx*(half+5),half+2,w-half-2), y:clamp(Y(q.y)+dy*(full?22:16),17,h-17), half,
    }))
    const clear = candidates.filter(pos => used.every(box => Math.abs(pos.x-box.x) > half+box.half || Math.abs(pos.y-box.y)>(full?27:21)))
    const at = clear.find(pos => ticks.every(tick => Math.abs(pos.x-tick.x)>half+tick.half || Math.abs(pos.y-tick.y)>20))
      ?? clear[0] ?? candidates[0]
    used.push(at)
    return <text className="ag-name" key={i} x={at.x} y={at.y+5} fill={color}>{name}</text>
  })
  return <svg ref={svg} className="ag-plot" viewBox={'0 0 '+w+' '+h} role="img"
    aria-label={t('Argand diagram. You can also edit the coordinate fields.', '复平面。也可以使用输入框修改坐标。')}
    onPointerDown={startDrag} onPointerMove={e=>track(e)}
    onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}
    onContextMenu={e=>{if (full) e.preventDefault()}}>
    <g pointerEvents="none">
      <g className="ag-grid">{axes}</g>
      <g fill={green} fillOpacity=".135">{fills}</g>
      <path d={'M0 '+Y(0)+'H'+w+'M'+X(0)+' 0V'+h} stroke="#627e72" strokeWidth="1.55"/>
      <path d={'M'+(w-10)+' '+(Y(0)-4)+'l10 4 -10 4ZM'+X(0)+' 0l-4 10h8Z'} fill="#627e72"/>
      <g className="ag-axis"><text x={w-20} y={Y(0)-10}>Re</text><text x={X(0)+21} y="19">Im</text>
        {!marks.some(m=>distance(m.q,O)*k < 14) && <text x={X(0)-13} y={ty}>O</text>}</g>
      {lines}
    </g>
    {marks.map(({q,key,color,open,name},i) => <g key={i} transform={'translate('+xy(q)+')'} pointerEvents={key?'auto':'none'}
      className={key ? 'ag-drag' : undefined}>
      {key && <circle r={hitRadius} fill="transparent"/>}
      {key && <circle r={full ? 21 : 17} fill={color} fillOpacity={drag?.key===key?0.24:0.10}/>}
      <circle r={key?(full?8:6.7):name?5.5:4.5} strokeWidth={2.3} fill={open ? paper : color} stroke={open ? color : paper}/>
    </g>)}
    <g pointerEvents="none">{labels}</g>
  </svg>
}
