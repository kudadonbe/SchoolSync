/**
 * UI styling helpers for attendance components
 */

import type { DailyContextualRecord } from '@/types'
import { generateMessageFromMinimalData, generateWeekendMessageSync, generateFridayMessage } from '@/utils/externalMessageGenerator'
import { parseMessageWithReferences, type ProcessedMessage } from '@/utils/messageHelpers'
import { formatLeaveMessage } from '@/utils/leaveHelpers'

// Enhanced message types that include structured data for link processing
export interface EnhancedAttendanceMessage {
  text: string
  className: string
  processedMessage?: ProcessedMessage
}

export interface EnhancedMobileMessage {
  primary: string
  secondary?: string
  lines?: string[]
  className: string
  processedMessage?: ProcessedMessage
}

// Helper function to generate special day messages for fallback scenarios
function getSpecialMessage(record: DailyContextualRecord): string | null {
  if (record.holidayInfo?.name) {
    return record.holidayInfo.name
  }
  if (record.isWeekend) {
    return 'Weekend rest day - Enjoy your time off!'
  }
  return null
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
 * @param record - Daily contextual attendance record
 * @returns CSS classes string for row styling
 */
export function getAttendanceRowClass(record: DailyContextualRecord): string {
  switch (record.status) {
    case 'leave':
      return 'bg-yellow-50 border-b border-yellow-200'
    case 'holiday':
      return 'bg-red-50 border-b border-red-200 opacity-80' // Red for all holidays
    case 'academic_break':
      return 'bg-sky-50 border-b border-sky-200' // Sky blue for academic breaks
    case 'weekend':
      return 'bg-red-50 border-b border-red-200 opacity-80' // Red for weekends
    case 'late':
      return 'bg-amber-50 border-b border-amber-200'
    case 'absent':
      return 'bg-red-50 border-b border-red-200'
    case 'no_record':
      return 'bg-gray-50 border-b border-gray-200'
    case 'future':
      return 'bg-gray-50 border-b border-gray-200'
    case 'present':
    default:
      return 'hover:bg-gray-50 border-b border-gray-100'
  }
}

// Desktop table row styling with subtle borders (one step lighter than background)
export function getAttendanceTableRowClass(record: DailyContextualRecord): string {
  switch (record.status) {
    case 'leave':
      return 'bg-yellow-50 dark:bg-yellow-900/20 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 border-b border-yellow-300 dark:border-yellow-800 transition-colors'
    case 'holiday':
      return 'bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 border-b border-red-300 dark:border-red-800 opacity-80 transition-colors' // Red for all holidays
    case 'academic_break':
      return 'bg-sky-50 dark:bg-sky-900/20 hover:bg-sky-100 dark:hover:bg-sky-900/30 border-b border-sky-300 dark:border-sky-800 transition-colors' // Sky blue for academic breaks
    case 'weekend':
      return 'bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 border-b border-red-300 dark:border-red-800 opacity-80 transition-colors' // Red for weekends
    case 'late':
      return 'bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/30 border-b border-amber-300 dark:border-amber-800 transition-colors'
    case 'absent':
      return 'bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 border-b border-red-300 dark:border-red-800 transition-colors'
    case 'no_record':
      return 'bg-gray-50 dark:bg-gray-900/20 hover:bg-gray-100 dark:hover:bg-gray-900/30 border-b border-gray-300 dark:border-gray-700 transition-colors'
    case 'future':
      return 'bg-gray-50 dark:bg-gray-900/20 hover:bg-gray-100 dark:hover:bg-gray-900/30 border-b border-gray-300 dark:border-gray-700 transition-colors'
    case 'present':
      return 'bg-gray-50 dark:bg-gray-900/20 hover:bg-gray-100 dark:hover:bg-gray-900/30 border-b border-gray-300 dark:border-gray-700 transition-colors'
    default:
      return 'hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-colors'
  }
}

/**
 * Get CSS classes for attendance status badges
 * @param status - Attendance status string
 * @returns CSS classes string for badge styling
 */
export function getAttendanceStatusBadgeClass(status: string): string {
  const classes = {
    present: 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400',
    late: 'bg-amber-100 dark:bg-amber-900/20 text-amber-800 dark:text-amber-400',
    absent: 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400',
    no_record: 'bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-400',
    leave: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400',
    holiday: 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400 opacity-80', // Red for holidays
    weekend: 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400 opacity-80',
    future: 'bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-400',
    academic_break: 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400' // Blue for academic breaks
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-400'
}

/**
 * Get user-friendly label for attendance status
 * @param status - Attendance status string
 * @returns Human-readable status label
 */
export const getAttendanceStatusLabel = (status: string): string => {
  const labels = {
    present: 'Present',
    late: 'Late',
    absent: 'Absent',
    no_record: 'No Record',
    leave: 'On Leave',
    holiday: 'Holiday',
        academic_break: 'Academic Break',
    weekend: 'Weekend',
    future: 'Future'
  }
  return labels[status as keyof typeof labels] || status
}





/**
 * Get CSS classes for day/date text coloring in attendance records
 * Holidays and weekends use red, academic breaks use sky blue
 * @param record - Daily contextual attendance record
 * @returns CSS classes string for text coloring
 */


/**
 * Get CSS classes for day/date text coloring in attendance records
 * Holidays and weekends use red, academic breaks use sky blue
 * @param record - Daily contextual attendance record
 * @returns CSS classes string for text coloring
 */
export function getAttendanceDateTextClass(record: DailyContextualRecord): string {
  if (record.status === 'holiday' || record.status === 'weekend') {
    return 'text-red-600 dark:text-red-400'
  } else if (record.status === 'academic_break') {
    return 'text-sky-600 dark:text-sky-400'
  } else {
    return 'text-gray-900 dark:text-gray-100'
  }
}

/**
 * Get message content and styling for attendance records without data
 * @param record - Daily contextual attendance record
 * @returns Object with message text and CSS classes
 */


export function getAttendanceMessage(
  record: DailyContextualRecord
): EnhancedAttendanceMessage {
  // PRIORITY 0: Check if it's Friday - ALL Fridays get Friday messages
  const dateToCheck = record.dateContext?.dayOfWeek || new Date(record.date || '').toLocaleDateString('en-US', { weekday: 'long' })
  if (dateToCheck.toLowerCase() === 'friday') {
    const fridayMessage = generateFridayMessage(record.attendanceContext, record.date || '')
    const processedMessage = parseMessageWithReferences(fridayMessage)
    return {
      text: fridayMessage,
      processedMessage,
      className: 'text-red-700 font-medium' // Using red like weekends since Friday is weekend
    }
  }

  // Leave Message
  if (record.leaveInfo) {
    return {
      text: formatLeaveMessage(record.leaveInfo, false),
      className: 'text-green-700 font-medium'
    }
  }

  // Holiday Message (not academic break) - use enhanced generator
  if (record.status === 'holiday' && !record.holidayInfo?.isAcademicBreak) {
    try {
      const enhancedMessage = generateMessageFromMinimalData({
        displayName: record.holidayInfo?.name || 'Holiday',
        messageType: 'holiday',
        // Let the generator classify the holiday automatically based on name
        // This will map to proper categories like 'eid', 'ramadan', 'islamic', 'national', etc.
        attendanceContext: record.attendanceContext
      })

      if (enhancedMessage) {
        return {
          text: enhancedMessage,
          className: 'text-red-700 font-medium'
        }
      }
    } catch (error) {
      console.warn('Failed to generate enhanced holiday message, using fallback:', error)
    }

    // Fallback to simple message
    const holidayName = record.holidayInfo?.name || getSpecialMessage(record) || 'Public holiday - Enjoy your well-deserved rest!'
    return {
      text: holidayName,
      className: 'text-red-700 font-medium'
    }
  }

  // Academic Break Message - use enhanced generator
  if (record.status === 'academic_break' || record.holidayInfo?.isAcademicBreak) {
    try {
      const enhancedMessage = generateMessageFromMinimalData({
        displayName: record.holidayInfo?.name || 'Academic Break',
        messageType: 'academic_break',
        // Academic breaks always use 'academic' category from message bank
        category: 'academic',
        attendanceContext: record.attendanceContext
      })

      if (enhancedMessage) {
        return {
          text: enhancedMessage,
          className: 'text-sky-700 font-medium'
        }
      }
    } catch (error) {
      console.warn('Failed to generate enhanced academic break message, using fallback:', error)
    }

    // Fallback to simple message
    const breakName = record.holidayInfo?.name || 'Academic Break'
    return {
      text: breakName,
      className: 'text-sky-700 font-medium'
    }
  }

  // Weekend Message - use dedicated weekend generator
  if (record.status === 'weekend') {
    try {
      const dayOfWeek = record.dateContext?.dayOfWeek || 'Weekend'
      const enhancedMessage = generateWeekendMessageSync(dayOfWeek, record.attendanceContext)

      if (enhancedMessage) {
        return {
          text: enhancedMessage,
          className: 'text-red-700 font-medium'
        }
      }
    } catch (error) {
      console.warn('Failed to generate enhanced weekend message, using fallback:', error)
    }

    // Fallback to simple message
    const weekendMsg = getSpecialMessage(record) || 'Weekend rest day - Enjoy your time off!'
    return {
      text: weekendMsg,
      className: 'text-red-700 font-medium'
    }
  }

  // No Record Message
  if (record.status === 'no_record') {
    return {
      text: 'No Attendance Record',
      className: 'text-gray-600 font-medium'
    }
  }

  // Default fallback
  return {
    text: 'No Data Available',
    className: 'text-gray-500 font-medium'
  }
}

/**
 * Get mobile message content and styling for attendance records
 * @param record - Daily contextual attendance record
 * @param formatLeaveMessage - Function to format leave messages
 * @param getSpecialDayMessage - Function to generate special day messages
 * @returns Object with structured message content and CSS classes, or null if no message
 */
export function getAttendanceMobileMessage(
  record: DailyContextualRecord
): EnhancedMobileMessage | null {
  // PRIORITY 0: Check if it's Friday - ALL Fridays get Friday messages
  const dateToCheck = record.dateContext?.dayOfWeek || new Date(record.date || '').toLocaleDateString('en-US', { weekday: 'long' })
  if (dateToCheck.toLowerCase() === 'friday') {
    const fridayMessage = generateFridayMessage(record.attendanceContext, record.date || '')
    const processedMessage = parseMessageWithReferences(fridayMessage)
    return {
      primary: fridayMessage,
      processedMessage,
      secondary: 'Jummah Day',
      className: 'mb-2 text-red-700 text-sm'
    }
  }

  // Check if any message condition is met
  if (!record.leaveInfo && !record.isHoliday && !record.isWeekend &&
      record.rowMessageType !== 'absent' && record.rowMessageType !== 'no_record' &&
      record.rowMessageType !== 'academic_break') {
    return null
  }

  // Leave Message
  if (record.leaveInfo) {
    const leaveText = formatLeaveMessage(record.leaveInfo, true)
    const lines = leaveText.split('\n').filter((line: string) => line.trim() !== '')
    return {
      primary: lines[0] || 'Leave',
      lines: lines.length > 1 ? lines.slice(1) : undefined,
      className: 'mb-2 text-green-700 text-sm'
    }
  }

  // Holiday Message (not academic break) - use enhanced generator
  if (record.isHoliday && !record.holidayInfo?.isAcademicBreak) {
    try {
      const enhancedMessage = generateMessageFromMinimalData({
        displayName: record.holidayInfo?.name || 'Holiday',
        messageType: 'holiday',
        // Let the generator classify the holiday automatically based on name
        attendanceContext: record.attendanceContext
      })

      if (enhancedMessage) {
        return {
          primary: enhancedMessage,
          className: 'mb-2 text-red-700 text-sm'
        }
      }
    } catch (error) {
      console.warn('Failed to generate enhanced holiday message for mobile, using fallback:', error)
    }

    // Fallback to simple message
    const holidayName = record.holidayInfo?.name ||
                       getSpecialMessage(record) ||
                       'Public holiday - Enjoy your well-deserved rest!'
    return {
      primary: holidayName,
      className: 'mb-2 text-red-700 text-sm'
    }
  }

  // Academic Break Message - use enhanced generator
  if (record.holidayInfo?.isAcademicBreak) {
    try {
      const enhancedMessage = generateMessageFromMinimalData({
        displayName: record.holidayInfo?.name || 'Academic Break',
        messageType: 'academic_break',
        category: 'academic',
        attendanceContext: record.attendanceContext
      })

      if (enhancedMessage) {
        return {
          primary: enhancedMessage,
          secondary: 'Academic Break Period',
          className: 'mb-2 text-sky-700 text-sm'
        }
      }
    } catch (error) {
      console.warn('Failed to generate enhanced academic break message for mobile, using fallback:', error)
    }

    // Fallback to simple message
    const breakName = record.holidayInfo?.name || 'Academic Break'
    return {
      primary: breakName,
      secondary: 'Academic Break Period',
      className: 'mb-2 text-sky-700 text-sm'
    }
  }

  // Weekend Message - use dedicated weekend generator
  if (record.isWeekend) {
    try {
      const dayOfWeek = record.dateContext?.dayOfWeek || 'Weekend'
      const enhancedMessage = generateWeekendMessageSync(dayOfWeek, record.attendanceContext)

      if (enhancedMessage) {
        return {
          primary: enhancedMessage,
          className: 'mb-2 text-red-700 text-sm'
        }
      }
    } catch (error) {
      console.warn('Failed to generate enhanced weekend message for mobile, using fallback:', error)
    }

    // Fallback to simple message
    const weekendMsg = getSpecialMessage(record) || 'Weekend rest day - Enjoy your time off!'
    return {
      primary: weekendMsg,
      className: 'mb-2 text-red-700 text-sm'
    }
  }

  // Status Messages
  if (record.rowMessageType === 'absent') {
    return {
      primary: 'Absent',
      className: 'text-center text-sm text-red-700'
    }
  }

  if (record.rowMessageType === 'no_record') {
    return {
      primary: 'No Attendance Record',
      className: 'text-center text-sm text-gray-600'
    }
  }

  if (record.rowMessageType === 'academic_break') {
    return {
      primary: record.rowMessage || 'Academic Break',
      className: 'text-center text-sm text-sky-700'
    }
  }

  return null
}

