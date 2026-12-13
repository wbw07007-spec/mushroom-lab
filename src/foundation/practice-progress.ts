export type Completion = 'first' | 'retry' | 'assisted' | 'legacy' | 'self-check'
export type RetryTarget = { kind: 'option' | 'component'; index: number }

export type AttemptRecord = {
  attempts: number
  firstCorrect: boolean | null
  hintUsed: boolean
  solutionSeen: boolean
  completion: Completion | null
  retryTarget?: RetryTarget
}

export type FoundationProgress = Record<string, AttemptRecord>
export type PracticeEvent = 'correct' | 'incorrect' | 'hint' | 'solution' | 'self-check'
export const progressKey = 'mushroom:p1-foundation:v2'
export const legacyProgressKey = 'mushroom:p1-foundation:v1'

const empty: AttemptRecord = {
  attempts: 0, firstCorrect: null, hintUsed: false, solutionSeen: false, completion: null,
}
const completions: readonly Completion[] = ['first', 'retry', 'assisted', 'legacy', 'self-check']

export function advanceProgress(previous: AttemptRecord | undefined, event: PracticeEvent, retryTarget?: RetryTarget): AttemptRecord {
  const record = previous ?? empty
  if (record.completion) return record
  if (event === 'hint') return { ...record, hintUsed: true }
  if (event === 'solution') return { ...record, solutionSeen: true }
  if (event === 'self-check') return { ...record, completion: 'self-check' }

  const correct = event === 'correct'
  const completion = !correct ? null :
    record.hintUsed || record.solutionSeen ? 'assisted' :
    record.attempts === 0 ? 'first' : 'retry'
  const next: AttemptRecord = { ...record, attempts: record.attempts + 1, firstCorrect: record.firstCorrect ?? correct, completion }
  if (!correct && retryTarget) next.retryTarget = retryTarget
  else delete next.retryTarget
  return next
}

function parseStored(value: string | null): unknown {
  try { return JSON.parse(value ?? 'null') } catch { return null }
}

export function decodeProgress(legacy: string | null, current: string | null, known: ReadonlySet<string>): FoundationProgress {
  const legacyIds = parseStored(legacy)
  const progress: FoundationProgress = {}
  if (Array.isArray(legacyIds)) {
    for (const id of legacyIds) {
      if (typeof id === 'string' && known.has(id)) progress[id] = { ...empty, completion: 'legacy' }
    }
  }
  const records = parseStored(current)
  if (!records || typeof records !== 'object' || Array.isArray(records)) return progress
  for (const [id, value] of Object.entries(records)) {
    if (!known.has(id) || !value || typeof value !== 'object') continue
    const { attempts, firstCorrect, hintUsed, solutionSeen, completion, retryTarget } = value
    if (!Number.isSafeInteger(attempts) || attempts < 0 ||
        (firstCorrect !== null && typeof firstCorrect !== 'boolean') ||
        typeof hintUsed !== 'boolean' || typeof solutionSeen !== 'boolean' ||
        (completion !== null && !completions.includes(completion))) continue
    const record: AttemptRecord = { attempts, firstCorrect, hintUsed, solutionSeen, completion }
    if (!completion && retryTarget && (retryTarget.kind === 'option' || retryTarget.kind === 'component') &&
        Number.isSafeInteger(retryTarget.index) && retryTarget.index >= 0) {
      record.retryTarget = { kind: retryTarget.kind, index: retryTarget.index }
    }
    progress[id] = record
  }
  return progress
}
