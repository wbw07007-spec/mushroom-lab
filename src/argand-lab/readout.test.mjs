import assert from 'node:assert/strict'
import test from 'node:test'
import katex from 'katex'
import { angleOf, extrema, initial, operations, p, sections } from './model.ts'
import { formula, readout } from './readout.ts'

const en = text=>text
test('displayed equations and values match the notes examples without rounding exact results', () => {
  const square = {...initial('square'),z:p(-7,24)}
  assert.deepEqual(formula(square),['z^2=-7+24i'])
  assert.deepEqual(readout(square,en),['z_1=3+4i','z_2=-3-4i'])
  assert.deepEqual(formula(initial('cubic')),['z^{3}-3z^{2}+z+5=0'])
  assert.deepEqual(formula(initial('cube')),['z^3=1'])
  assert.deepEqual(formula(initial('sector')),['0<\\arg(z-a)\\le \\frac{\\pi}{4}','|z-a|\\le 2'])
  assert.deepEqual(formula({...initial('circle'),a:p(-1)}),['|z+1|<2'])
  const reversed = {...initial('ray'),reverse:true}
  assert.equal(readout(reversed,en)[1],'\\arg (a-z)=-\\frac{3\\pi}{4}')
})
test('displayed formulae render with KaTeX in each mode and at zero', () => {
  const states = sections.flatMap(({modes})=>modes.map(initial)).concat(
    Object.keys(operations).map(operation=>({...initial('number'),operation})))
  for(const s of states) {
    for(const state of [s,{...s,a:p(0),b:p(0),z:p(0),constant:0,radius:0,angle:180}]) {
      for(const v of [...formula(state),...readout(state,en)]) {
        assert.doesNotMatch(v,/NaN|Infinity|=\\approx/)
        katex.renderToString(v,{throwOnError:true})
      }
    }
  }
})
test('tangent points on the negative real axis have principal argument π', () => {
  for(const y of [-2,2]){
    const contact=extrema(p(-3,y),2).tangents.find(q=>q.y===0)
    assert.ok(contact)
    assert.equal(angleOf(contact),Math.PI)
  }
})
