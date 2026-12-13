import { sub } from './vector-math.ts'
import type { Vec } from './vector-math.ts'
import { buildExploreDiagram } from './vector-explore-model.ts'
import type { ExploreObject } from './vector-explore-model.ts'
import { palette } from './vector-scenes.ts'
import type { Diagram } from './vector-scenes.ts'

export type DerivedVector =
  | { id: string; kind: 'position'; pointId: string }
  | { id: string; kind: 'displacement'; fromId: string; toId: string }

const zero: Vec = [0, 0, 0]

export function buildDerivedDiagram(
  objects: ExploreObject[], vectors: readonly DerivedVector[], referenceId: string | null,
): Diagram {
  const base = buildExploreDiagram(objects)
  const reference = objects.find(object => object.id === referenceId && object.kind === 'point')
  const origin = reference?.origin ?? zero
  const originLabel = reference ? 'O′' : 'O'
  const fromReference = (at: Vec) => sub(at, origin)
  const endpoints = new Map(base.points.map(point => [point.id, point]))
  const points = base.points.map(point => ({
    ...point,
    at: fromReference(point.at),
    label: point.id === reference?.id ? originLabel + ' = ' + point.label : point.label,
  }))
  if (reference && !reference.visible) {
    points.push({ id: 'reference-origin', at: zero, label: originLabel, color: base.points[0].color })
  }

  const arrows = base.arrows.map(arrow => ({ ...arrow, from: fromReference(arrow.from), to: fromReference(arrow.to) }))
  for (const vector of vectors) {
    if (vector.kind === 'position') {
      const point = endpoints.get(vector.pointId)
      if (!point) continue
      const components = fromReference(point.at)
      arrows.push({ id: vector.id, label: originLabel + point.label, color: palette.a, from: zero, to: components, components })
    } else {
      const start = endpoints.get(vector.fromId)
      const end = endpoints.get(vector.toId)
      if (!start || !end) continue
      arrows.push({
        id: vector.id, label: start.label + end.label, color: palette.result,
        from: fromReference(start.at), to: fromReference(end.at), components: sub(end.at, start.at),
      })
    }
  }

  return { points, arrows, lines: base.lines.map(line => ({ ...line, point: fromReference(line.point) })) }
}
