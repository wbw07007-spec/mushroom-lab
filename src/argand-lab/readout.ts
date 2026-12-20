import { realCubic } from './equations.ts'
import { angle, complex, eq, fmt, op, pi, poly } from './format.ts'
import { angleOf, circleRay, norm, operate, probe, roots, type Point, type State, type T } from './model.ts'

const operations = {
  polar: 'z=x+iy', conjugate: 'z^*=x-iy', add: 'z+w', subtract: 'z-w', multiply: 'zw', divide: 'q=\\dfrac{z}{w}',
}
export const arg = (variable: string, radians: number | null, t: T) => {
  if (radians === null) return '\\arg '+variable+'\\quad\\text{'+t('undefined','无定义')+'}'
  const value = angle(radians)
  return '\\arg '+variable + (value.startsWith('\\approx') ? value : '=' + value)
}
export function formula(s: State) {
  const { a,b,z,relation,radius,reverse,mode } = s
  const diff = (q: Point) => q.y ? 'z-('+complex(q)+')' : poly([1,-q.x])
  const ray = (name: string) => '\\arg('+(reverse ? name+'-z' : 'z-'+name)+')='+pi(s.angle)
  switch (mode) {
    case 'circle': return ['|'+diff(a)+'|'+op(relation)+fmt(radius)]
    case 'bisector': return ['|'+diff(a)+'|'+op(relation)+'|'+diff(b)+'|']
    case 'ray': return [ray('a')]
    case 'intersection': return ['|z-a|='+fmt(radius),ray('b')]
    case 'sector': return ['0'+op(s.lower?'≤':'<')+'\\arg(z-a)'+op(s.edge?'≤':'<')+pi(s.angle),'|z-a|'+op(s.arc?'≤':'<')+fmt(radius)]
    case 'number': return [operations[s.operation]]
    case 'quadratic': return [poly([1,s.linear,s.constant])+'=0']
    case 'square': return ['z^2='+complex(z)]
    case 'cubic': return [poly([1,...realCubic(z,s.real).coefficients])+'=0']
    case 'cube': return ['z^3='+fmt(s.constant)]
  }
}
export function readout(s: State, t: T) {
  const { da,db,theta } = probe(s)
  const length = (text: string,value: number) => '|'+text+'|'+eq(value)+fmt(value)
  const value = (name: string,q: Point) => name+eq(q.x,q.y)+complex(q)
  switch (s.mode) {
    case 'circle': return [value('z',s.z),length('z-a',da)]
    case 'bisector': return [length('z-a',da),length('z-b',db)]
    case 'ray': return [value('z',s.z),arg(s.reverse?'(a-z)':'(z-a)',theta,t)]
    case 'sector': return [length('z-a',da),arg('(z-a)',theta,t)]
    case 'intersection': return circleRay(s).points.map((q,i)=>value('z_'+(i+1),q))
    case 'number': {
      const result = operate(s.z,s.b,s.operation)
      if (!result) return []
      if (s.operation === 'polar') return [length('z',norm(s.z)),arg('z',angleOf(s.z),t)]
      return [value(s.operation === 'divide' ? 'q' : operations[s.operation].split('=')[0],result)]
    }
    default: return roots(s).map((q,i)=>value('z_'+(i+1),q))
  }
}
