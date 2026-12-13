import { add, isZero, parseScalar } from './vector-math.ts'
import type { Vec } from './vector-math.ts'
import { palette } from './vector-scenes.ts'
import type { Diagram } from './vector-scenes.ts'

export type ObjectKind = 'point' | 'vector' | 'line'
export type ExploreObject = {
  id: string
  label: string
  kind: ObjectKind
  color: string
  origin: Vec
  direction: Vec
  visible: boolean
}
export type ExploreComparison = {
  startId: string | null
  endId: string | null
  referenceId: string | null
  showStart: boolean
  showEnd: boolean
  showDisplacement: boolean
}
export type ExploreBoard = { objects: ExploreObject[]; nextId: number; comparison: ExploreComparison }

const storageKey = 'mushroom:vector-explore:v1'
const zero: Vec = [0, 0, 0]
const colors = [palette.a, palette.b, palette.aux, palette.result]
const symbols = { point: 'P', vector: 'v', line: 'L' }

export function emptyBoard(): ExploreBoard {
  return { objects: [], nextId: 1, comparison: readComparison(null, []) }
}

function createObject(kind: ObjectKind, number: number): ExploreObject {
  return {
    id: 'object-' + number,
    label: symbols[kind] + number,
    kind,
    color: colors[(number - 1) % colors.length],
    origin: zero,
    direction: kind === 'point' ? zero : [1, 1, 0],
    visible: true,
  }
}

export function addExploreObject(board: ExploreBoard, kind: ObjectKind): ExploreBoard {
  return { ...board, objects: [...board.objects, createObject(kind, board.nextId)], nextId: board.nextId + 1 }
}

export function initialBoard(): ExploreBoard {
  return { objects: [
    { ...createObject('point', 1), origin: [1, -2, 2] },
    { ...createObject('vector', 2), origin: [-2, 0, -1], direction: [2, 2, 2] },
    { ...createObject('line', 3), origin: [0, 1, 0], direction: [1, 0, 1] },
  ], nextId: 4, comparison: { ...readComparison(null, []), endId: 'object-1' } }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function readComparison(value: unknown, objects: ExploreObject[]): ExploreComparison {
  const saved = isRecord(value) ? value : {}
  function pointId(id: unknown, includeOrigin: boolean) {
    if (id === 'origin' && includeOrigin) return id
    return typeof id === 'string' && objects.some(object => object.kind === 'point' && object.id === id) ? id : null
  }
  return {
    startId: saved.startId === undefined ? 'origin' : pointId(saved.startId, true),
    endId: pointId(saved.endId, true) ?? (value == null ? objects.find(object => object.kind === 'point')?.id ?? null : null),
    referenceId: pointId(saved.referenceId, false),
    showStart: saved.showStart === true,
    showEnd: saved.showEnd === true,
    showDisplacement: saved.showDisplacement === true,
  }
}

function isCoordinates(value: unknown): value is Vec {
  return Array.isArray(value) && value.length === 3 &&
    value.every(coordinate => typeof coordinate === 'number' &&
      parseScalar(coordinate.toFixed(6)) === coordinate)
}

export function readExploreBoard(): ExploreBoard {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (!isRecord(saved) || !Array.isArray(saved.objects) ||
      typeof saved.nextId !== 'number' || !Number.isSafeInteger(saved.nextId) || saved.nextId < 1) {
      return initialBoard()
    }
    const objects: ExploreObject[] = []
    const numbers = new Set<number>()
    for (const entry of saved.objects as unknown[]) {
      if (!isRecord(entry) || typeof entry.id !== 'string' || !/^object-[1-9]\d*$/.test(entry.id) ||
        (entry.kind !== 'point' && entry.kind !== 'vector' && entry.kind !== 'line') ||
        !isCoordinates(entry.origin) || !isCoordinates(entry.direction) || typeof entry.visible !== 'boolean') continue
      const number = Number(entry.id.slice('object-'.length))
      if (number >= saved.nextId || numbers.has(number)) continue
      numbers.add(number)
      objects.push({ ...createObject(entry.kind, number), origin: entry.origin, direction: entry.direction, visible: entry.visible })
    }
    return { objects, nextId: saved.nextId, comparison: readComparison(saved.comparison, objects) }
  } catch {
    return initialBoard()
  }
}

export function saveExploreBoard(board: ExploreBoard) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(board))
  } catch {
    // The current board remains usable when browser storage is unavailable.
  }
}

export function buildExploreDiagram(objects: ExploreObject[]): Diagram {
  const diagram: Diagram = {
    points: [{ id: 'origin', at: zero, label: 'O', color: '#69796f' }],
    arrows: [],
    lines: [],
  }
  for (const object of objects) {
    if (!object.visible) continue
    const { id, label, color, origin, direction } = object
    const mark = { id, label, color }
    if (object.kind === 'point') diagram.points.push({ ...mark, at: origin })
    if (object.kind === 'vector') diagram.arrows.push({ ...mark, from: origin, to: add(origin, direction), components: direction })
    if (object.kind === 'line' && !isZero(direction)) diagram.lines.push({ ...mark, point: origin, direction })
  }
  return diagram
}
