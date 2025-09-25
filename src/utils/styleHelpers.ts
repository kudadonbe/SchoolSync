/**
 * UI styling helpers for attendance components
 */

import type { EnhancedAttendanceRecord } from '@/tools/components/types'

export interface BreakTime {
  time: string
  type: 'OUT' | 'IN'
  corrected?: boolean
}

// Returns a deterministic icon name for a given date string
export const getRandomPerfectIcon = (dateStr: string): string => {
  const icons = ['star', 'trophy', 'badge', 'heart', 'fire', 'sparkles']
  let hash = 0
  for (let i = 0; i < dateStr.length; i++) {
    const char = dateStr.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  const index = Math.abs(hash) % icons.length
  return icons[index]
}

/**
 * Get CSS classes for attendance table rows
 * @param record - Enhanced attendance record
 * @returns CSS classes string for row styling
 */
export const getAttendanceRowClass = (record: EnhancedAttendanceRecord): string => {
  switch (record.status) {
    case 'leave':
      return 'bg-yellow-50 border-l-2 border-yellow-400'
    case 'absent':
      return 'bg-orange-50 border-l-2 border-orange-400'
    case 'late':
      return 'bg-amber-50 border-l-2 border-orange-200'
    case 'holiday':
      return 'bg-red-50/40 border-l-2 border-red-300'
    case 'weekend':
      return 'bg-red-50/40 border-l-2 border-red-300'
    case 'future':
      return 'hover:bg-gray-50'
    default:
      return 'hover:bg-gray-50'
  }
}

/**
 * Get CSS classes for attendance status badges
 * @param status - Attendance status string
 * @returns CSS classes string for badge styling
 */
export function getAttendanceStatusBadgeClass(status: string): string {
  const classes = {
    present: 'bg-green-100 text-green-800',
    late: 'bg-amber-100 text-amber-800',
    absent: 'bg-red-100 text-red-800',
    no_record: 'bg-gray-100 text-gray-800',
    leave: 'bg-yellow-100 text-yellow-800',
    holiday: 'bg-purple-100 text-purple-800 opacity-80',
    weekend: 'bg-red-100 text-red-800 opacity-80',
    future: 'bg-gray-100 text-gray-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

/**
 * Get user-friendly label for attendance status
 * @param status - Attendance status string
 * @returns Human-readable status label
 */
export function getAttendanceStatusLabel(status: string): string {
  const labels = {
    present: 'Present',
    late: 'Late',
    absent: 'Absent',
    no_record: 'No Record',
    leave: 'On Leave',
    holiday: 'Holiday',
    weekend: 'Weekend',
    future: 'Future'
  }
  return labels[status as keyof typeof labels] || status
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
