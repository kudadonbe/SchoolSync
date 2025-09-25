/**
 * Leave message formatting utilities for consistent display across components
 */

export interface LeaveInfo {
  type?: string
  label?: string
  reason?: string
}

/**
 * Format leave type/label into a professional, natural-language message in Title Case
 * @param info - Leave information object
 * @param splitLines - Whether to split main message and reason on separate lines
 * @returns Formatted leave message
 */
export function formatLeaveMessage(info?: LeaveInfo, splitLines = false): string {
  const raw = (info?.label || info?.type || '').toLowerCase()
  if (!raw) return splitLines ? 'On leave' : 'On leave'

  const has = (s: string) => raw.includes(s)

  let main = ''

  // Handle specific MoE AppSheet leave types
  if (has('salaam') && (has('mc') || has('w/ mc'))) {
    main = 'On Sick Leave (MC)'
  } else if (has('salaam')) {
    main = 'On Sick Leave'
  } else if (has('family leave')) {
    main = 'On Family Responsibility Leave'
  } else if (has('annual leave')) {
    main = 'On Annual Leave'
  } else if (has('official leave')) {
    main = 'On Official Leave'
  } else if (has('paternity leave')) {
    main = 'On Paternity Leave'
  } else if (has('pre-maternity leave')) {
    main = 'On Pre-Maternity Leave'
  } else if (has('maternity leave')) {
    main = 'On Maternity Leave'
  } else if (has('hajj leave')) {
    main = 'On Hajj Leave'
  } else if (has('umra leave')) {
    main = 'On Umra Leave'
  } else if (has('hithaanee chuttee')) {
    main = 'On Circumcision Leave' // Hithaanee Chuttee = Circumcision
  } else {
    // Generic handler: convert to Title Case
    const label = info?.label || info?.type || 'leave'
    const titleCaseLabel = label.replace(/\w\S*/g, (txt) =>
      txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase())

    // Check if "leave" is already present to avoid duplication
    main = titleCaseLabel.toLowerCase().includes('leave')
      ? `On ${titleCaseLabel}`
      : `On ${titleCaseLabel} Leave`
  }

  const reason = info?.reason && info.reason.trim().length > 0 ? info.reason.trim() : ''

  if (splitLines && reason) {
    return `${main}.\n${reason}`
  } else if (splitLines) {
    return main
  } else if (reason) {
    return `${main}, ${reason}`
  } else {
    return main
  }
}

/**
 * Get a short label for leave type (for badges, compact displays)
 * @param info - Leave information object
 * @returns Short leave label
 */
export function getShortLeaveLabel(info?: LeaveInfo): string {
  const raw = (info?.label || info?.type || '').toLowerCase()
  if (!raw) return 'LV'

  const has = (s: string) => raw.includes(s)

  // Short codes for common leave types
  if (has('salaam') && (has('mc') || has('w/ mc'))) return 'SL(MC)'
  if (has('salaam')) return 'SL'
  if (has('family leave')) return 'FRL'
  if (has('annual leave')) return 'AL'
  if (has('official leave')) return 'OL'
  if (has('paternity leave')) return 'PL'
  if (has('pre-maternity leave')) return 'PML'
  if (has('maternity leave')) return 'ML'
  if (has('hajj leave')) return 'HL'
  if (has('umra leave')) return 'UL'
  if (has('hithaanee chuttee')) return 'CL'

  // Generic: take first letters of each word, max 4 chars
  const words = (info?.label || info?.type || 'leave').split(/\s+/)
  return words.map(w => w.charAt(0).toUpperCase()).join('').substring(0, 4)
}

/**
 * Get CSS classes for leave type styling
 * @returns CSS classes string
 */
export function getLeaveTypeClasses(): string {
  // Currently no special classes needed since all leave types use standard formatting
  return ''
}

/**
 * Calculate total break time from break records
 * @param breaks - Array of break time records with type and time
 * @param date - Date string for break calculation (YYYY-MM-DD format)
 * @returns Object with total break minutes and formatted time string
 */
export function calculateBreakTime(breaks: Array<{time: string, type: 'OUT' | 'IN'}>, date: string): {
  totalMinutes: number
  formattedTime: string
} {
  let totalBreakMs = 0

  // Process breaks in pairs (OUT -> IN)
  for (let i = 0; i < breaks.length - 1; i += 2) {
    if (breaks[i].type === 'OUT' && breaks[i + 1]?.type === 'IN') {
      const breakOut = new Date(`${date}T${breaks[i].time}`)
      const breakIn = new Date(`${date}T${breaks[i + 1].time}`)
      totalBreakMs += (breakIn.getTime() - breakOut.getTime())
    }
  }

  const totalMinutes = Math.floor(totalBreakMs / (1000 * 60))
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  const formattedTime = hours > 0
    ? `${hours}h ${minutes}m`
    : `${minutes}m`

  return {
    totalMinutes,
    formattedTime
  }
}

/**
 * Format break times as readable time ranges
 * @param breaks - Array of break time records
 * @returns Array of break time pairs as strings
 */
export function formatBreakTimeRanges(breaks: Array<{time: string, type: 'OUT' | 'IN'}>): string[] {
  const pairs: string[] = []

  for (let i = 0; i < breaks.length - 1; i += 2) {
    if (breaks[i].type === 'OUT' && breaks[i + 1]?.type === 'IN') {
      pairs.push(`${breaks[i].time} - ${breaks[i + 1].time}`)
    }
  }

  // Handle unpaired breaks
  if (breaks.length % 2 === 1) {
    const lastBreak = breaks[breaks.length - 1]
    if (lastBreak.type === 'OUT') {
      pairs.push(`${lastBreak.time} - ongoing`)
    } else {
      pairs.push(`- ${lastBreak.time}`)
    }
  }

  return pairs
}
