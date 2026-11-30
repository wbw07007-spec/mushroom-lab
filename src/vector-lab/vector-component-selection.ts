import { vectorComponentSteps } from './vector-math.ts'
import type { ComponentAxis } from './vector-math.ts'
import { componentGuide } from './vector-scenes.ts'
import type { Diagram } from './vector-scenes.ts'

export type ComponentSelection = { id: string; axis: ComponentAxis | null; fullPath: boolean }
export type SelectedGuide = ComponentSelection & NonNullable<ReturnType<typeof componentGuide>>

export function toggleComponent(selections: readonly ComponentSelection[], id: string, axis: ComponentAxis | null): readonly ComponentSelection[] {
  const previous = selections.find(selection => selection.id === id)
  if (!previous) return [...selections, { id, axis, fullPath: false }]
  if (axis === null) return selections.filter(selection => selection.id !== id)
  const nextAxis = previous.axis === axis && !previous.fullPath ? null : axis
  return selections.map(selection => selection.id === id ? { ...selection, axis: nextAxis } : selection)
}

export function toggleComponentPath(selections: readonly ComponentSelection[], id: string): readonly ComponentSelection[] {
  return selections.map(selection => selection.id === id ? { ...selection, fullPath: !selection.fullPath } : selection)
}

export function visibleComponentGuides(diagram: Diagram, selections: readonly ComponentSelection[]): SelectedGuide[] {
  return selections.flatMap(selection => {
    const guide = componentGuide(diagram, selection.id)
    return guide ? [{ ...guide, ...selection }] : []
  })
}

export function displayedComponentSteps(guides: readonly SelectedGuide[]) {
  return guides.flatMap(guide => {
    const steps = vectorComponentSteps(guide.from, guide.to)
    if (guide.fullPath) return steps.map(step => ({ ...step, active: step.axis === guide.axis }))
    const index = steps.findIndex(step => step.axis === guide.axis)
    if (index < 0) return []
    const end: [number, number, number] = [...guide.from]
    end[index] = guide.to[index]
    return [{ ...steps[index], from: guide.from, to: end, active: true }]
  })
}
