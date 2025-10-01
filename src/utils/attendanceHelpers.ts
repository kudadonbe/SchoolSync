import type {
  DutyRoster,
  Staff,
  Holidays,
  SpecialDuty,
  WorkSchedulePolicy,
  DailyOverride,
  DisplayAttendanceRecord,
  DisplayAttendanceStatus,
  ProcessedAttendance,
  StaffAttendanceLog,
  UnixTimestamp,
  AttendanceRecord,
  PunchStatus,
  AttendanceCorrectionLog,
  RemovedPunchLog,
  BreakPunch,
  BreakTime,
} from '@/types'

import type { Timestamp } from 'firebase/firestore'
import { formatTimeHHMMSS, formatTimeUTC, formatDateLocal } from '@/utils'

/**
 * Get scheduled in time for a user on a specific date.
 * Falls back to type-based schedule or early punch detection.
 */
export function getScheduledInTime(
  userId: string,
  date: string,
  firstPunchIn: string,
  dutyRoster: DutyRoster,
  staffList: Staff[],
): string {
  const workSchedulePolicy = getWorkSchedulePolicyForDate(date, dutyRoster.workSchedulePolicies)
  const specialDuty = getSpecialDutyForDate(date, dutyRoster.specialDutys)
  const dailyOverride = getDailyOverrideForDate(date, dutyRoster.dailyOverrides)
  const staff = staffList.find((s) => s.user_id === userId)
  const type = staff?.staff_type

  // Priority 1: Work Schedule Policy (government-mandated like Ramadan)
  if (workSchedulePolicy && workSchedulePolicy.startTime) {
    return workSchedulePolicy.startTime
  }

  // Priority 2: Special Duty (individual assignments)
  if (specialDuty) {
    return specialDuty.time
  }

  // If listed in EarlyDuty overrides
  if (dailyOverride?.EarlyDuty?.includes(userId)) {
    return dutyRoster.dutyTimes.find((duty) => duty.type === 'EarlyDuty')?.time || ''
  }

  // If listed in DefaultSchedule overrides
  if (dailyOverride?.DefaultSchedule?.includes(userId)) {
    return dutyRoster.dutyTimes.find((duty) => duty.type === 'DefaultSchedule')?.time || ''
  }

  // If listed in AcademicDuty overrides
  if (dailyOverride?.AcademicDuty?.includes(userId)) {
    return dutyRoster.dutyTimes.find((duty) => duty.type === 'AcademicDuty')?.time || ''
  }

  // Fallback: If early punch detected (±30min around 06:45)
  if ((type === 'Admin' || type === 'Labor') && isNearEarlyDutyTime(firstPunchIn)) {
    return dutyRoster.dutyTimes.find((duty) => duty.type === 'EarlyDuty')?.time || ''
  }

  // Academic schedule
  if (type === 'Academic') {
    return dutyRoster.dutyTimes.find((duty) => duty.type === 'AcademicDuty')?.time || ''
  }

  // Default for all others
  return dutyRoster.dutyTimes.find((duty) => duty.type === 'DefaultSchedule')?.time || ''
}

/**
 * Calculates scheduled out time based on scheduled in time and special duty periods.
 * Considers special duty periods which may have different working hours.
 * @param scheduledInTime - string in "HH:mm" format
 * @param date - Date string for checking special duties (optional)
 * @param dutyRoster - Duty roster containing special duties (optional)
 * @returns string in "HH:mm" format
 */
export function getScheduledOutTime(
  scheduledInTime: string,
  date?: string,
  dutyRoster?: DutyRoster
): string {
  const [h, m] = scheduledInTime.split(':').map(Number)
  const inMinutes = h * 60 + m

  // Default work duration is 6 hours
  let workDurationHours = 6

  // Check for work schedule policy with custom duration or outTime
  if (date && dutyRoster) {
    const workSchedulePolicy = getWorkSchedulePolicyForDate(date, dutyRoster.workSchedulePolicies)
    if (workSchedulePolicy) {
      // Priority 1: Use explicit endTime if provided
      if (workSchedulePolicy.endTime) {
        return workSchedulePolicy.endTime
      }

      // Priority 2: Use workingHours if provided
      if (workSchedulePolicy.workingHours) {
        workDurationHours = workSchedulePolicy.workingHours
      }
    } else {
      // Fallback: Check for special duty with custom duration or outTime
      const specialDuty = getSpecialDutyForDate(date, dutyRoster.specialDutys)
      if (specialDuty) {
        // Priority 1: Use explicit outTime if provided
        if (specialDuty.outTime) {
          return specialDuty.outTime
        }

        // Priority 2: Use duration if provided
        if (specialDuty.duration) {
          const durationHours = specialDuty.duration
          if (!isNaN(durationHours)) {
            workDurationHours = durationHours
          }
        }
      }
    }
  }

  const outMinutes = inMinutes + (workDurationHours * 60)
  const outH = Math.floor(outMinutes / 60) % 24
  const outM = outMinutes % 60

  return `${String(outH).padStart(2, '0')}:${String(outM).padStart(2, '0')}`
}

/**
 * Calculate late minutes after scheduled in + grace period.
 */
export function calculateLateMinutes(scheduled: string, actual: string, grace: number): number {
  const [sh, sm] = scheduled.split(':').map(Number)
  const [ah, am] = actual.split(':').map(Number)
  const scheduledMinutes = sh * 60 + sm + grace
  const actualMinutes = ah * 60 + am

  return Math.max(0, actualMinutes - scheduledMinutes)
}

/**
 * Checks if punch time is within ±30 min of EarlyDuty (06:45)
 */
function isNearEarlyDutyTime(time: string): boolean {
  const total = toMinutes(time)
  return total >= 375 && total <= 435 // Between 06:15 and 07:15
}

export function isWithinSpecialDuty(
  dateStr: string,
  specialDuty: { from: string; to: string },
): boolean {
  const start = new Date(specialDuty.from)
  const end = new Date(specialDuty.to)
  const current = new Date(dateStr)
  return current >= start && current <= end
}

export function getWorkSchedulePolicyForDate(
  dateStr: string,
  workSchedulePolicies: WorkSchedulePolicy[],
): WorkSchedulePolicy | null {
  const date = new Date(dateStr)
  const matchingPolicies = workSchedulePolicies.filter((policy) => {
    const start = new Date(policy.from)
    const end = new Date(policy.to)
    return date >= start && date <= end
  })
  return matchingPolicies.length > 0 ? matchingPolicies[0] : null
}

export function getSpecialDutyForDate(
  dateStr: string,
  specialDuties: SpecialDuty[],
): SpecialDuty | null {
  const date = new Date(dateStr)
  const matchingDuties = specialDuties.filter((duty) => {
    const start = new Date(duty.from)
    const end = new Date(duty.to)
    return date >= start && date <= end
  })
  return matchingDuties.length > 0 ? matchingDuties[0] : null
}

export function isHoliday(
  date: string,
  publicHolidays: Holidays[],
  specialHolidays: Holidays[],
): boolean {
  const isPublicHoliday = publicHolidays.some((holiday) => holiday.date === date)
  const isSpecialHoliday = specialHolidays.some((holiday) => holiday.date === date)
  return isPublicHoliday || isSpecialHoliday
}

/**
 * Get the name of a holiday for a specific date
 * Returns the holiday name if found, null if not a holiday
 */
export function getHolidayName(
  date: string,
  publicHolidays: Holidays[],
  specialHolidays: Holidays[],
): string | null {
  const publicHoliday = publicHolidays.find((holiday) => holiday.date === date)
  if (publicHoliday) {
    return publicHoliday.name
  }

  const specialHoliday = specialHolidays.find((holiday) => holiday.date === date)
  if (specialHoliday) {
    return specialHoliday.name
  }

  return null
}

/**
 * Check if a date falls within an academic break period
 * @param date - Date string in YYYY-MM-DD format
 * @param academicBreaks - Array of academic break periods
 * @returns true if date is within any academic break
 */
export function isAcademicBreak(
  date: string,
  academicBreaks: { name: string; from: string; to: string }[],
): boolean {
  return academicBreaks.some(breakPeriod => {
    return date >= breakPeriod.from && date <= breakPeriod.to
  })
}

/**
 * Get the name of academic break for a specific date
 * @param date - Date string in YYYY-MM-DD format
 * @param academicBreaks - Array of academic break periods
 * @returns Academic break name if found, null otherwise
 */
export function getAcademicBreakName(
  date: string,
  academicBreaks: { name: string; from: string; to: string }[],
): string | null {
  const breakPeriod = academicBreaks.find(breakPeriod => {
    return date >= breakPeriod.from && date <= breakPeriod.to
  })

  return breakPeriod ? breakPeriod.name : null
}

/**
 * Enhanced holiday detection that includes academic breaks for admin staff
 * @param date - Date string in YYYY-MM-DD format
 * @param publicHolidays - Array of public holidays
 * @param specialHolidays - Array of special holidays
 * @param academicBreaks - Array of academic break periods
 * @param includeAcademicBreaks - Whether to include academic breaks (true for admin staff)
 * @returns true if date is a holiday (including academic breaks if specified)
 */
export function isHolidayWithAcademicBreaks(
  date: string,
  publicHolidays: Holidays[],
  specialHolidays: Holidays[],
  academicBreaks: { name: string; from: string; to: string }[],
  includeAcademicBreaks: boolean = false,
): boolean {
  const isRegularHoliday = isHoliday(date, publicHolidays, specialHolidays)

  if (includeAcademicBreaks) {
    return isRegularHoliday || isAcademicBreak(date, academicBreaks)
  }

  return isRegularHoliday
}

/**
 * Get comprehensive holiday name including academic breaks
 * @param date - Date string in YYYY-MM-DD format
 * @param publicHolidays - Array of public holidays
 * @param specialHolidays - Array of special holidays
 * @param academicBreaks - Array of academic break periods
 * @param includeAcademicBreaks - Whether to include academic breaks
 * @returns Holiday or academic break name if found, null otherwise
 */
export function getComprehensiveHolidayName(
  date: string,
  publicHolidays: Holidays[],
  specialHolidays: Holidays[],
  academicBreaks: { name: string; from: string; to: string }[],
  includeAcademicBreaks: boolean = false,
): string | null {
  // First check regular holidays
  const regularHolidayName = getHolidayName(date, publicHolidays, specialHolidays)
  if (regularHolidayName) {
    return regularHolidayName
  }

  // Then check academic breaks if enabled
  if (includeAcademicBreaks) {
    return getAcademicBreakName(date, academicBreaks)
  }

  return null
}

export function getDailyOverrideForDate(
  dateStr: string,
  dailyOverrides: DailyOverride[],
): DailyOverride | null {
  const override = dailyOverrides.find((override) => override.date === dateStr)
  return override || null
}

export function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function toSeconds(time: string): number {
  const [h, m, s] = time.split(':').map(Number)
  return h * 3600 + m * 60 + (s ?? 0)
}

/**
 * Sorts punch records by date and time (ascending).
 */
export function sortPunchRecords(records: DisplayAttendanceRecord[]): DisplayAttendanceRecord[] {
  return [...records].sort((a, b) => {
    if (a.date === b.date) {
      return a.time.localeCompare(b.time)
    }
    return a.date.localeCompare(b.date)
  })
}

export function normalizePunchStatus(
  punchTime: string,
  scheduledIn: string,
  scheduledOut: string,
  originalStatus: DisplayAttendanceStatus,
  grace = 4,
  earlyWindow = 10,
  lateWindow = 10,
): DisplayAttendanceStatus {
  // ✅ Preserve raw break statuses
  if (originalStatus === 'BREAK IN' || originalStatus === 'BREAK OUT') {
    return originalStatus
  }

  const time = toMinutes(punchTime)
  const inMin = toMinutes(scheduledIn)
  const outMin = toMinutes(scheduledOut)

  // ✅ CHECK IN: between earlyWindow before and grace after scheduledIn
  if (time >= inMin - earlyWindow && time <= inMin + grace) {
    return 'CHECK IN'
  }

  // ✅ CHECK OUT: between grace before and lateWindow after scheduledOut
  if (time >= outMin - grace && time <= outMin + lateWindow) {
    return 'CHECK OUT'
  }

  // ✅ Leave unknown or unmapped statuses untouched
  return originalStatus
}

export function newAttendanceRecord(dateStr: string): ProcessedAttendance {
  const newRecord: ProcessedAttendance = {
    date: dateStr,
    day: new Date(dateStr).toLocaleString('en-us', { weekday: 'long' }),
    firstCheckIn: '',
    lastCheckOut: '',
    breaks: [],
    missingCheckIn: false,
    missingCheckOut: false,
    isWeekend: false,
    lateMinutes: 0,
    isHoliday: false,
    lastBreakTimes: {
      'BREAK IN': null,
      'BREAK OUT': null,
    },
  }
  return newRecord
}

export function convertToAttendanceRecords(logs: StaffAttendanceLog[]): AttendanceRecord[] {
  return logs.map((log) => {
    const dateObj = toDateSafe(log.timestamp)!
    const dateStr = formatDateLocal(dateObj)
    const timeStr = formatTimeUTC(dateObj)

    return {
      user_id: log.staffId,
      date: dateStr,
      time: timeStr,
      punch_status: log.workCode as PunchStatus,
      log_status: log.status ?? 0,
    }
  })
}

/**
 * Converts raw Firestore attendance logs to display-friendly format.
 *
 * @param logs - Raw logs from Firestore
 * @returns Formatted logs for UI
 */
export function convertToDisplayRecords(logs: StaffAttendanceLog[]): DisplayAttendanceRecord[] {
  const statusMap: Record<number, DisplayAttendanceStatus> = {
    0: 'CHECK IN',
    1: 'CHECK OUT',
    2: 'BREAK OUT',
    3: 'BREAK IN',
    4: 'OVERTIME IN',
    5: 'OVERTIME OUT',
  }

  return logs.map((log) => {
    const dateObj = toDateSafe(log.timestamp)!
    // console.log('DEBUG:', dateObj, '→', dateObj.toISOString(), '→', formatTimeLocal(dateObj))
    return {
      id: log.id!,
      user_id: log.staffId,
      date: formatDateLocal(dateObj),
      time: formatTimeUTC(dateObj),
      status: statusMap[log.workCode] ?? 'UNKNOWN',
    }
  })
}

/**
 * Safely converts a Firestore Timestamp or plain Unix timestamp object to JavaScript Date.
 *
 * @param input - Timestamp (with .toDate()) or raw object { seconds }
 * @returns JavaScript Date object
 */
export function toDateSafe(input?: UnixTimestamp | Timestamp | Date): Date | undefined {
  if (!input) return undefined

  if (input instanceof Date) return input

  if (typeof input === 'object' && 'toDate' in input && typeof input.toDate === 'function') {
    return input.toDate()
  }

  if (typeof input === 'object' && 'seconds' in input && typeof input.seconds === 'number') {
    return new Date(input.seconds * 1000)
  }

  console.warn('❌ toDateSafe(): Unrecognized input', input)
  return undefined
}

export function deduplicatePunches(
  punches: DisplayAttendanceRecord[],
  thresholdSeconds = 10,
): {
  deduplicated: DisplayAttendanceRecord[]
  removed: DisplayAttendanceRecord[]
} {
  const deduplicated: DisplayAttendanceRecord[] = []
  const removed: DisplayAttendanceRecord[] = []

  const sortedPunches = [...punches].sort((a, b) => {
    if (a.date === b.date) {
      return a.time.localeCompare(b.time)
    }
    return a.date.localeCompare(b.date)
  })

  for (const current of sortedPunches) {
    const isEntry = current.status === 'CHECK IN' || current.status === 'BREAK IN'
    const isExit = current.status === 'CHECK OUT' || current.status === 'BREAK OUT'
    const currentSecs = toSeconds(current.time)

    const matchIndex = deduplicated.findIndex(
      (r) =>
        r.status === current.status &&
        r.date === current.date &&
        Math.abs(toSeconds(r.time) - currentSecs) <= thresholdSeconds,
    )

    if (matchIndex === -1) {
      deduplicated.push(current)
    } else {
      const existing = deduplicated[matchIndex]
      const existingSecs = toSeconds(existing.time)

      if (isEntry) {
        if (currentSecs < existingSecs) {
          removed.push(existing)
          deduplicated[matchIndex] = current // keep earlier
        } else {
          removed.push(current) // discard later
        }
      } else if (isExit) {
        if (currentSecs > existingSecs) {
          removed.push(existing)
          deduplicated[matchIndex] = current // keep later
        } else {
          removed.push(current) // discard earlier
        }
      }
    }
  }

  return {
    deduplicated,
    removed,
  }
}

export function removeCancelledPairs(punches: DisplayAttendanceRecord[]): {
  removed: DisplayAttendanceRecord[]
} {
  const removed: DisplayAttendanceRecord[] = []
  const used = new Set<number>()

  const sorted = [...punches].sort((a, b) => {
    if (a.date === b.date) return a.time.localeCompare(b.time)
    return a.date.localeCompare(b.date)
  })

  for (let i = 0; i < sorted.length; i++) {
    if (used.has(i)) continue
    const a = sorted[i]

    for (let j = i + 1; j < sorted.length; j++) {
      if (used.has(j)) continue
      const b = sorted[j]

      if (
        a.user_id === b.user_id &&
        a.date === b.date &&
        a.time === b.time &&
        isOppositeStatus(a.status, b.status)
      ) {
        removed.push(a, b)
        used.add(i)
        used.add(j)
        break
      }
    }
  }

  return { removed }
}

function isOppositeStatus(a: string, b: string): boolean {
  const pairs: Record<string, string> = {
    'CHECK IN': 'CHECK OUT',
    'CHECK OUT': 'CHECK IN',
    'BREAK IN': 'BREAK OUT',
    'BREAK OUT': 'BREAK IN',
  }
  return pairs[a] === b
}

export function convertCorrectionsToDisplayRecords(
  corrections: AttendanceCorrectionLog[],
): DisplayAttendanceRecord[] {
  const map: Record<AttendanceCorrectionLog['correctionType'], DisplayAttendanceStatus> = {
    checkIn: 'CHECK IN',
    checkOut: 'CHECK OUT',
    breakIn: 'BREAK IN',
    breakOut: 'BREAK OUT',
    otIn: 'OVERTIME IN',
    otOut: 'OVERTIME OUT',
    wrongWorkcode: 'CHECK IN', // optionally skip
  }

  return corrections
    .filter((c) => c.status !== 'rejected')
    .map((c) => ({
      user_id: c.staffId,
      date: c.date,
      time: formatTimeHHMMSS(c.requestedTime),
      status: map[c.correctionType],
    }))
}

export function filterNoisyBreakPunches(
  punches: DisplayAttendanceRecord[],
  enable = true,
): DisplayAttendanceRecord[] {
  if (!enable) {
    return [...punches].sort((a, b) => {
      if (a.date === b.date) return a.time.localeCompare(b.time)
      return a.date.localeCompare(b.date)
    })
  }

  // ✅ Separate break punches and others
  const breakPunches = punches.filter((p) => p.status === 'BREAK IN' || p.status === 'BREAK OUT')
  const otherPunches = punches.filter((p) => p.status !== 'BREAK IN' && p.status !== 'BREAK OUT')

  // 🔃 Sort break punches by date and time
  const sorted = [...breakPunches].sort((a, b) => {
    if (a.date === b.date) return a.time.localeCompare(b.time)
    return a.date.localeCompare(b.date)
  })

  // 🧠 Group break punches by date
  const groupedByDate = new Map<string, DisplayAttendanceRecord[]>()
  for (const p of sorted) {
    if (!groupedByDate.has(p.date)) groupedByDate.set(p.date, [])
    groupedByDate.get(p.date)!.push(p)
  }

  const finalBreaks: DisplayAttendanceRecord[] = []

  for (const daily of groupedByDate.values()) {
    const used = new Set<number>()
    const valid: DisplayAttendanceRecord[] = []
    let expect: 'BREAK OUT' | 'BREAK IN' = 'BREAK OUT' // Always expect OUT first

    for (let i = 0; i < daily.length; i++) {
      const p = daily[i]
      if (used.has(i)) continue

      // ✅ Accept punch if it matches the expectation
      if (p.status === expect) {
        valid.push(p)
        used.add(i)
        expect = expect === 'BREAK OUT' ? 'BREAK IN' : 'BREAK OUT'
      }
      // ✅ Allow unexpected lone punch (e.g., single BREAK IN or BREAK OUT)
      else if (
        (p.status === 'BREAK OUT' && expect === 'BREAK IN') ||
        (p.status === 'BREAK IN' && expect === 'BREAK OUT')
      ) {
        valid.push(p)
        used.add(i)
        // keep same expectation
      }
      // ❌ Skip misordered or repeated punch (e.g., BREAK IN after BREAK IN)
    }

    finalBreaks.push(...valid)
  }

  // ✅ Merge cleaned breaks with other punches
  return [...otherPunches, ...finalBreaks].sort((a, b) => {
    if (a.date === b.date) return a.time.localeCompare(b.time)
    return a.date.localeCompare(b.date)
  })
}

export function cleanDisplayAttendanceLogs(
  iClockDisplay: DisplayAttendanceRecord[],
  corrections: AttendanceCorrectionLog[],
  thresholdSeconds = 10,
  skipCancellation = false,
  skipNoiseFilter = false,
): {
  iClockLog: DisplayAttendanceRecord[]
  correctionLog: DisplayAttendanceRecord[]
  removed: RemovedPunchLog[]
} {
  const correctionDisplay = convertCorrectionsToDisplayRecords(corrections)
  const all = [...iClockDisplay, ...correctionDisplay]

  // Step 1: Cancel exact opposite pairs at same second
  const { removed: cancelledPairs } = skipCancellation ? { removed: [] } : removeCancelledPairs(all)

  const afterCancellation = all.filter(
    (p) =>
      !cancelledPairs.some(
        (c) =>
          c.user_id === p.user_id &&
          c.date === p.date &&
          c.time === p.time &&
          c.status === p.status,
      ),
  )

  // Step 2: Deduplicate using second-level threshold
  const { deduplicated, removed: duplicates } = deduplicatePunches(
    afterCancellation,
    thresholdSeconds,
  )

  // Step 3: Optionally remove noisy break patterns
  const cleaned = filterNoisyBreakPunches(deduplicated, !skipNoiseFilter)

  const key = (r: DisplayAttendanceRecord) => `${r.user_id}_${r.date}_${r.time}_${r.status}`
  const cleanedKeys = new Set(cleaned.map(key))
  const duplicateKeys = new Set(duplicates.map(key))
  const cancellationKeys = new Set(cancelledPairs.map(key))
  const noisyKeys = new Set(deduplicated.filter((p) => !cleaned.includes(p)).map((p) => key(p)))

  // Split logs by source
  const iClockLog = iClockDisplay.filter((r) => cleanedKeys.has(key(r)))
  const correctionLog = correctionDisplay.filter((r) => cleanedKeys.has(key(r)))

  // Build removal report
  const sourceMap = new Map<
    string,
    { source: 'iclock' | 'correction'; record: DisplayAttendanceRecord }
  >()
  iClockDisplay.forEach((r) => sourceMap.set(key(r), { source: 'iclock', record: r }))
  correctionDisplay.forEach((r) => sourceMap.set(key(r), { source: 'correction', record: r }))

  const removed: RemovedPunchLog[] = []
  const seen = new Set<string>()

  for (const k of duplicateKeys) {
    const ref = sourceMap.get(k)
    if (ref && !seen.has(k)) {
      removed.push({ source: ref.source, reason: 'duplicate', record: ref.record })
      seen.add(k)
    }
  }

  for (const k of cancellationKeys) {
    const ref = sourceMap.get(k)
    if (ref && !seen.has(k)) {
      removed.push({ source: ref.source, reason: 'cancellation', record: ref.record })
      seen.add(k)
    }
  }

  for (const k of noisyKeys) {
    const ref = sourceMap.get(k)
    if (ref && !seen.has(k)) {
      removed.push({ source: ref.source, reason: 'noise', record: ref.record })
      seen.add(k)
    }
  }

  return {
    iClockLog,
    correctionLog,
    removed,
  }
}

export function formatBreakPairs(breaks: BreakPunch[]): Array<[string, string]> {
  const pairs: Array<[string, string]> = []
  let tempOut: string | null = null

  for (const b of breaks) {
    if (b.type === '(OUT)') {
      if (tempOut !== null) {
        // Previous OUT had no matching IN
        pairs.push([tempOut, '--'])
      }
      tempOut = b.time
    } else if (b.type === '(IN)') {
      if (tempOut !== null) {
        pairs.push([tempOut, b.time])
        tempOut = null
      } else {
        pairs.push(['--', b.time])
      }
    }
  }

  // Any final OUT left unmatched
  if (tempOut !== null) {
    pairs.push([tempOut, '--'])
  }

  return pairs
}

export function mergeAttendanceLogs(
  existing: DisplayAttendanceRecord[],
  incoming: DisplayAttendanceRecord[],
): DisplayAttendanceRecord[] {
  const seenKeys = new Set(existing.map((log) => `${log.user_id}-${log.date}-${log.time}`))

  const merged = [...existing]
  for (const log of incoming) {
    const key = `${log.user_id}-${log.date}-${log.time}`
    if (!seenKeys.has(key)) {
      merged.push(log)
    }
  }

  return merged.sort((a, b) => {
    const aKey = `${a.date}-${a.time}`
    const bKey = `${b.date}-${b.time}`
    return aKey.localeCompare(bKey)
  })
}

export function mergeAttendanceCorrections(
  existing: AttendanceCorrectionLog[],
  incoming: AttendanceCorrectionLog[],
  startDate: string,
  endDate: string,
): AttendanceCorrectionLog[] {
  // 1. Keep only corrections outside the fetched range
  const keepOld = existing.filter((item) => item.date < startDate || item.date > endDate)

  // 2. Use a Map to deduplicate incoming records by ID
  const incomingMap = new Map<string, AttendanceCorrectionLog>()
  for (const item of incoming) {
    if (item.id) {
      incomingMap.set(item.id, item)
    }
  }

  // 3. Merge → keep all outside-range records + overwrite in-range ones
  return [...keepOld, ...incomingMap.values()]
}




// ----- new functions added below -----

/**
 * Calculate working hours between check-in and check-out times, accounting for break periods
 * @param inTimeStr - Check-in time in HH:mm:ss format
 * @param outTimeStr - Check-out time in HH:mm:ss format
 * @param breaks - Array of break time records sorted by time
 * @param date - Date string in YYYY-MM-DD format (for proper time calculation)
 * @returns Working hours in HH:mm format or '--:--' if invalid
 */
export function calculateWorkingHours(
  inTimeStr: string,
  outTimeStr: string,
  breaks: BreakTime[],
  date: string
): string {
  if (!inTimeStr || !outTimeStr) {
    return '--:--'
  }

  const inTime = new Date(`${date}T${inTimeStr}`)
  const outTime = new Date(`${date}T${outTimeStr}`)
  let diffMs = outTime.getTime() - inTime.getTime()

  // If check-out is before check-in, assume next day checkout
  if (diffMs < 0) {
    diffMs += 24 * 60 * 60 * 1000 // Add 24 hours
  }

  // Subtract break time if any (process paired breaks: OUT -> IN)
  for (let i = 0; i < breaks.length - 1; i += 2) {
    if (breaks[i].type === 'OUT' && breaks[i + 1]?.type === 'IN') {
      const breakOut = new Date(`${date}T${breaks[i].time}`)
      const breakIn = new Date(`${date}T${breaks[i + 1].time}`)
      const breakDuration = breakIn.getTime() - breakOut.getTime()

      // Only subtract positive break durations
      if (breakDuration > 0) {
        diffMs -= breakDuration
      }
    }
  }

  // Ensure we don't have negative working hours
  if (diffMs < 0) {
    diffMs = 0
  }

  const hours = Math.floor(diffMs / (1000 * 60 * 60))
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
}


// ----- form tools/utils/attendanceHelpers.ts -----
/**
 * Tools-specific attendance calculation helpers
 * These will be moved to main utils when finalized
 */


/**
 * Calculate total break time from breaks array
 * @param breaks - Array of break time records
 * @returns Formatted break time string or 'Incomplete' if breaks aren't paired
 */
export function calculateBreakTime(breaks: BreakTime[]): string {
  if (!breaks || breaks.length === 0 || breaks.length % 2 !== 0) {
    return 'Incomplete'
  }

  let totalMinutes = 0
  for (let i = 0; i < breaks.length; i += 2) {
    const outTime = breaks[i]
    const inTime = breaks[i + 1]

    if (outTime.type === 'OUT' && inTime.type === 'IN') {
      const outMinutes = parseTimeToMinutes(outTime.time)
      const inMinutes = parseTimeToMinutes(inTime.time)
      totalMinutes += inMinutes - outMinutes
    }
  }

  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
}

/**
 * Calculate early departure minutes
 * @param scheduledOutTime - Expected out time in HH:mm format
 * @param actualOutTime - Actual out time in HH:mm format
 * @returns Number of minutes departed early (0 if on time or late)
 */
export function calculateEarlyMinutes(scheduledOutTime: string, actualOutTime: string): number {
  const scheduled = parseTimeToMinutes(scheduledOutTime)
  const actual = parseTimeToMinutes(actualOutTime)

  if (actual >= scheduled) {
    return 0 // On time or overtime
  }

  const diffMinutes = scheduled - actual
  return Math.max(0, diffMinutes)
}

/**
 * Parse time string to minutes for calculations
 * @param timeStr - Time string in HH:MM format
 * @returns Total minutes since midnight
 */
export function parseTimeToMinutes(timeStr: string): number {
  const [hours, minutes] = timeStr.split(':').map(Number)
  return hours * 60 + minutes
}

/**
 * Format minutes to hours and minutes string
 * @param totalMinutes - Total minutes
 * @returns Formatted string like "2h 30m" or "45m"
 */
export function formatMinutesToHours(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
}

/**
 * Check if breaks array contains any break-in records
 * @param breaks - Array of break time records
 * @returns True if any break-in records exist
 */
export function hasBreakIn(breaks: BreakTime[]): boolean {
  return breaks.some(b => b.type === 'IN')
}

/**
 * Check if breaks array contains any break-out records
 * @param breaks - Array of break time records
 * @returns True if any break-out records exist
 */
export function hasBreakOut(breaks: BreakTime[]): boolean {
  return breaks.some(b => b.type === 'OUT')
}

/**
 * Check if breaks are properly paired (each OUT has a matching IN)
 * @param breaks - Array of break time records sorted by time
 * @returns True if all breaks are properly paired
 */
export function areBreaksPaired(breaks: BreakTime[]): boolean {
  if (breaks.length === 0) return true
  if (breaks.length % 2 !== 0) return false

  for (let i = 0; i < breaks.length - 1; i += 2) {
    if (breaks[i].type !== 'OUT' || breaks[i + 1].type !== 'IN') {
      return false
    }
  }
  return true
}

/**
 * Get missing break actions for UI suggestions
 * @param breaks - Array of break time records
 * @returns Array of suggested actions
 */
export function getMissingBreakActions(breaks: BreakTime[]): string[] {
  const actions: string[] = []

  if (hasBreakOut(breaks) && !hasBreakIn(breaks)) {
    actions.push('Add Break-in')
  }

  if (hasBreakIn(breaks) && !hasBreakOut(breaks)) {
    actions.push('Add Break-out')
  }

  return actions
}



/**
 * Determine attendance status based on various conditions
 * @param params - Status determination parameters
 * @returns Attendance status
 */
export function determineAttendanceStatus(params: {
  leaveLabel?: string
  inTimeStr?: string
  outTimeStr?: string
  lateMinutes: number
  regularHoliday: boolean
  isAcademicBreakPeriod: boolean
  isWeekend: boolean
  staffType?: string
  date: string
  todayISO: string
}): 'present' | 'absent' | 'leave' | 'holiday' | 'late' | 'weekend' | 'future' | 'no_record' | 'academic_break' {
  const {
    leaveLabel,
    inTimeStr,
    outTimeStr,
    lateMinutes,
    regularHoliday,
    isAcademicBreakPeriod,
    isWeekend: weekend,
    staffType,
    date,
    todayISO
  } = params

  // Priority 1: Leave status (has leave and no attendance)
  if (leaveLabel && !inTimeStr && !outTimeStr) {
    return 'leave'
  }

  // Priority 2: Present/Late status (has check-in)
  if (inTimeStr) {
    return lateMinutes > 0 ? 'late' : 'present'
  }

  // Priority 3: Holiday status
  if (regularHoliday && !inTimeStr && !leaveLabel) {
    return 'holiday'
  }

  // Priority 4: Academic break status (only for Academic staff)
  if (isAcademicBreakPeriod && !inTimeStr && !leaveLabel) {
    if (staffType === 'Academic') {
      return 'academic_break' // Academic staff expected not to work
    }
    // Non-academic staff during academic break - continue to other checks
  }

  // Priority 5: Weekend status
  if (weekend && !inTimeStr && !leaveLabel) {
    return 'weekend'
  }

  // Priority 6: Future dates (no data and no issues)
  if (!inTimeStr && !outTimeStr && !leaveLabel && !regularHoliday && !weekend) {
    if (date > todayISO) {
      return 'future'
    }
  }

  // Default: No record
  return 'no_record'
}
