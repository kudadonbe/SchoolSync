import rawLeaves from '@/data/moeAppSheetLeaves.json'
import type { AppSheetLeaveRecord } from '@/types/moeAppSheet'
import { formatDateLocal } from '@/utils'

export type MatchBy = 'IdNumber' | 'RequestedBy' | 'StaffName'

/**
 * Try parse various date flavours into a Date or null.
 * Accepts YYYY-MM-DD, ISO with time, or dd/MM/yyyy.
 */
function parseFlexibleDate(d?: string | null): Date | null {
  if (!d) return null
  const txt = String(d).trim()
  if (!txt) return null

  // Try native parse first (handles YYYY-MM-DD and full ISO)
  const native = new Date(txt)
  if (!isNaN(native.getTime())) return native

  // Try dd/MM/yyyy or d/M/yyyy
  const parts = txt.split('/')
  if (parts.length >= 3) {
    const [dd, mm, yyyy] = parts
    const iso = `${yyyy.padStart(4, '0')}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`
    const tryIso = new Date(iso)
    if (!isNaN(tryIso.getTime())) return tryIso
  }

  return null
}

/** small normalizer for robust string comparisons */
function normalizeStr(v?: string | number | null) {
  if (v === null || v === undefined) return ''
  return String(v).trim().toLowerCase()
}

/**
 * Build a date -> short label map for a staff's approved leaves.
 *
 * - staffId: value to match (matchBy field)
 * - startISO/endISO: optional clamp in "YYYY-MM-DD" (inclusive)
 * - matchBy: which AppSheet field to match (IdNumber, RequestedBy, StaffName)
 */
export function buildMoeLeaveDateMapForStaff(
  staffId: string | null | undefined,
  startISO?: string | null,
  endISO?: string | null,
  matchBy: MatchBy = 'StaffName',
): Record<string, string> {
  const map: Record<string, string> = {}
  if (!staffId) return map

  const clampStart = startISO ? new Date(startISO) : null
  const clampEnd = endISO ? new Date(endISO) : null

  const arr = rawLeaves as unknown as AppSheetLeaveRecord[]

  // Accept common "approved" statuses found in your data (lowercase)
  const allowedStatus = new Set(['complete', 'approved'])
  const needle = normalizeStr(staffId)

  for (const rec of arr) {
    const fieldVal =
      matchBy === 'IdNumber'
        ? rec.IdNumber
        : matchBy === 'RequestedBy'
        ? rec.RequestedBy
        : rec.StaffName
    if (!fieldVal) continue
    if (normalizeStr(fieldVal) !== needle) continue

    const statusNorm = normalizeStr(rec.Status)
    if (!allowedStatus.has(statusNorm)) continue

    // Prefer StartDate/EndDate, fallback to RequestedOn
    const s = parseFlexibleDate(rec.StartDate ?? rec.RequestedOn ?? null)
    const e = parseFlexibleDate(rec.EndDate ?? rec.CompletedOn ?? rec.RequestedOn ?? null) || s
    if (!s) continue

    if (clampStart && e! < clampStart) continue
    if (clampEnd && s > clampEnd) continue

    // Choose a short, friendly label for UI based on LeaveType
    const rawType = String(rec.LeaveType || '').trim()
    const rt = rawType.toLowerCase()
    const friendlyMap = (s: string) => {
      if (!s) return 'Leave'
      if (s.includes('family')) return 'Family Responsibility Leave'
      if (s.includes('salaam')) {
        if (s.includes('mc') || s.includes('m.c') || s.includes('w/ mc') || s.includes('with mc')) return 'Sick Leave (MC)'
        return 'Sick Leave'
      }
      if (s.includes('annual')) return 'Annual Leave'
      if (s.includes('maternity')) return 'Maternity Leave'
      if (s.includes('paternity')) return 'Paternity Leave'
      if (s.includes('bereave')) return 'Bereavement Leave'
      if (s.includes('special') && s.includes('family')) return 'Special Family Health Leave'
      if (s.includes('suspension')) return 'Suspension'
      if (s.includes('other')) return 'Other Leave'
      // Fallback: title-case the phrase and shorten if too long
      const title = s
        .split(/\s|\/|-/)
        .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : ''))
        .join(' ')
      return title.length <= 20 ? title : title.split(' ')[0]
    }

    const shortLabel = friendlyMap(rt)

    // Iterate dates inclusive and add to map as YYYY-MM-DD using formatDateLocal
    const cur = new Date(s)
    const endDateObj = e ?? s
    while (cur <= (endDateObj as Date)) {
      const key = formatDateLocal(cur) // uses your project's helper to produce YYYY-MM-DD
      if (!map[key]) map[key] = shortLabel
      cur.setDate(cur.getDate() + 1)
    }
  }

  return map
}

/**
 * Convenience: return raw AppSheet records for a staff (no normalization).
 */
export function getMoeLeavesForStaff(
  staffId: string | null | undefined,
  matchBy: MatchBy = 'IdNumber',
): AppSheetLeaveRecord[] {
  if (!staffId) return []
  const arr = rawLeaves as unknown as AppSheetLeaveRecord[]
  const needle = normalizeStr(staffId)
  return arr.filter((r) => {
    let field: string | number | undefined
    if (matchBy === 'IdNumber') {
      field = r.IdNumber
    } else if (matchBy === 'RequestedBy') {
      field = r.RequestedBy
    } else if (matchBy === 'StaffName') {
      field = r.StaffName
    }
    if (!field) return false
    return normalizeStr(field) === needle
  })
}
