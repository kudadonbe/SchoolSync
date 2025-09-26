/**
 * Enhanced Message Generator with External Message Bank Support
 * Integrates with multiple message sources (JSON, API, Firebase)
 */

import { messageBankManager } from '@/services/messageBankService'
import type { AttendanceContext, DateInfo, Holiday, AcademicBreak } from '@/types/dutyRoster'

// =============================================================================
// STREAMLINED INTERFACES FOR MINIMAL DATA INPUT
// =============================================================================

/**
 * Minimal input interface for streamlined message generation
 * No large arrays needed - just the essential pre-processed data
 */
export interface MinimalMessageInput {
  displayName: string              // "Independence Day", "Summer Break"
  messageType: 'holiday' | 'academic_break'
  category?: string               // 'eid', 'national', 'academic', etc.
  attendanceContext: AttendanceContext
}

/**
 * Enhanced record interface for generateRowMessage function
 * Contains all data needed for contextual message generation
 */
export interface MessageGenerationRecord {
  date: string
  inTime?: string
  outTime?: string
  leaveInfo?: {
    type: string
    label: string
    reason?: string
  }
  holidayInfo?: {
    name: string
    type: 'public' | 'special' | 'academic_break'
    category: string
  }
  isWeekend?: boolean
  attendanceContext: AttendanceContext
}

// =============================================================================
// HOLIDAY CLASSIFICATIONS - Maps actual holiday names to categories
// =============================================================================

const HOLIDAY_CLASSIFICATIONS: Record<string, { category: string; type: 'public' | 'special' }> = {
  // Public Islamic holidays (Eid celebrations)
  'eid-ul fithr': { category: 'eid', type: 'public' },
  'eid-ul al\'haa': { category: 'eid', type: 'public' },
  'eid-ul al\'haa - day 1': { category: 'eid', type: 'public' },
  'on the occasion of eid-ul fithr': { category: 'eid', type: 'public' },
  'on the occasion of eid-ul al\'haa': { category: 'eid', type: 'public' },

  // Public Ramadan period
  'last 23 days of ramadan': { category: 'ramadan', type: 'public' },
  'last 24 days of ramadan': { category: 'ramadan', type: 'public' },
  'last 25 days of ramadan': { category: 'ramadan', type: 'public' },
  'last 26 days of ramadan': { category: 'ramadan', type: 'public' },
  'last 27 days of ramadan': { category: 'ramadan', type: 'public' },
  'last 28 days of ramadan': { category: 'ramadan', type: 'public' },
  'last 29 days of ramadan': { category: 'ramadan', type: 'public' },

  // Public Islamic holidays
  'yaum al-arafah': { category: 'islamic', type: 'public' },
  'milad un nabi': { category: 'islamic', type: 'public' },
  'hijri new year': { category: 'islamic', type: 'public' },
  'the day maldives embraced islam': { category: 'islamic', type: 'public' },

  // Public National holidays
  'independence day': { category: 'national', type: 'public' },
  'on the occasion of independence day': { category: 'national', type: 'public' },
  'national day': { category: 'national', type: 'public' },
  'republic day': { category: 'national', type: 'public' },
  'victory day': { category: 'national', type: 'public' },

  // Special holidays (Presidential declarations/additional days off)
  'president\'s special offer': { category: 'special', type: 'special' },
  'president\'s special offer after eid al-fitr': { category: 'special', type: 'special' },
  'president\'s special offer after independence day occasion': { category: 'special', type: 'special' },
  'additional holiday': { category: 'special', type: 'special' },
  'special declaration': { category: 'special', type: 'special' },
  'presidential declaration': { category: 'special', type: 'special' },

  // Public general holidays
  'new year\'s day': { category: 'general', type: 'public' },
  'labour day': { category: 'general', type: 'public' }
}

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Classify holiday by name to determine message category and type
 * Now exported for use by other components and distinguishes public vs special
 */
export function classifyHoliday(holidayName: string): { category: string; type: 'public' | 'special' } {
  const normalized = holidayName.toLowerCase()
  return HOLIDAY_CLASSIFICATIONS[normalized] || { category: 'general', type: 'public' }
}

function getRandomMessage(messages: string[]): string {
  if (messages.length === 0) return ''
  return messages[Math.floor(Math.random() * messages.length)]
}

/**
 * Get deterministic message based on date to prevent duplicates from multiple calls
 */
function getDeterministicMessage(messages: string[], seed: string): string {
  if (messages.length === 0) return ''

  // Create a simple hash from the seed string
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32-bit integer
  }

  // Use the hash to select a message deterministically
  const index = Math.abs(hash) % messages.length
  return messages[index]
}

/**
 * Check if a given date or day name is Friday
 * This ensures ALL Fridays get Friday-specific messages regardless of status
 */
function isFriday(dateOrDay: string): boolean {
  if (dateOrDay.toLowerCase() === 'friday') {
    return true
  }

  // Check if it's a date string and extract day of week
  try {
    const date = new Date(dateOrDay)
    if (!isNaN(date.getTime())) {
      const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'long' })
      return dayOfWeek.toLowerCase() === 'friday'
    }
  } catch {
    // If it's not a valid date, treat as day name
  }

  return false
}

/**
 * Generate Friday-specific message for any Friday (weekend, holiday, work day)
 * This ensures ALL Fridays get Jummah messages regardless of their status
 * Uses deterministic selection to prevent duplicates from multiple calls
 */
export function generateFridayMessage(attendanceContext: AttendanceContext, dateSeed?: string): string {
  try {
    const messageBank = messageBankManager.getMessages('friday')

    if (messageBank) {
      const messageType = (
        attendanceContext.isPresent ||
        attendanceContext.hasCheckIn ||
        attendanceContext.hasCheckOut
      ) ? 'working' : 'resting'

      // Use deterministic selection if dateSeed is provided
      const selectedMessage = dateSeed
        ? getDeterministicMessage(messageBank[messageType], dateSeed)
        : getRandomMessage(messageBank[messageType])

      if (selectedMessage) {
        return selectedMessage // Friday messages don't need placeholder replacement
      }
    }

    // Fallback to hardcoded Friday messages
    const messageType = (
      attendanceContext.isPresent ||
      attendanceContext.hasCheckIn ||
      attendanceContext.hasCheckOut
    ) ? 'working' : 'resting'

    return FALLBACK_MESSAGES.friday[messageType]

  } catch (error) {
    console.error('❌ Error generating Friday message:', error)
    const isWorking = attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut
    return isWorking ?
      'Jummah Mubarak! Working on this blessed Friday - Thank you for your service!' :
      'Jummah Mubarak! May this blessed Friday bring you peace and spiritual growth!'
  }
}

// =============================================================================
// FALLBACK MESSAGES (Used when external service fails)
// =============================================================================

const FALLBACK_MESSAGES = {
  holiday: {
    working: 'Working on {name} - Thank you for your dedication!',
    resting: 'Happy {name}! Enjoy your well-deserved rest!'
  },
  weekend: {
    working: '{name} overtime - Thank you for your commitment!',
    resting: 'Happy {name}! Enjoy your time off!'
  },
  friday: {
    working: 'Jummah Mubarak! Working on this blessed Friday - Thank you for your service!',
    resting: 'Jummah Mubarak! May this blessed Friday bring you peace and spiritual growth!'
  },
  academic: {
    working: 'Working during {name} - Your dedication is appreciated!',
    resting: '{name} - Enjoy your break!'
  }
}

// =============================================================================
// NEW STREAMLINED MESSAGE GENERATORS
// =============================================================================

/**
 * Generate message using minimal pre-processed data
 * This is the new preferred method - no large arrays needed!
 */
export function generateMessageFromMinimalData(input: MinimalMessageInput): string {
  const { displayName, messageType, category, attendanceContext } = input

  try {
    // PRIORITY 1: Check if it's Friday - ALL Fridays get Friday messages
    if (isFriday(displayName)) {
      return generateFridayMessage(attendanceContext)
    }

    // Determine working vs resting
    const workingType = (
      attendanceContext.isPresent ||
      attendanceContext.hasCheckIn ||
      attendanceContext.hasCheckOut
    ) ? 'working' : 'resting'

    // Determine message category
    let messageCategory: string
    if (category) {
      messageCategory = category
    } else if (messageType === 'holiday') {
      const holidayClassification = classifyHoliday(displayName)
      messageCategory = holidayClassification.category
    } else if (messageType === 'academic_break') {
      messageCategory = 'academic'
    } else {
      // Fallback for any unexpected messageType
      messageCategory = 'general'
    }

    // Try to get message from external bank
    const messageBank = messageBankManager.getMessages(messageCategory)
    if (messageBank) {
      const randomMessage = getRandomMessage(messageBank[workingType])
      if (randomMessage) {
        // Special cases: Some categories don't need placeholder replacement
        if (messageCategory === 'friday' || messageCategory === 'special') {
          return randomMessage
        }

        // Replace placeholder with display name for other categories
        const placeholder = messageType === 'academic_break' ? '{break}' : '{name}'
        return randomMessage.replace(placeholder, displayName)
      }
    }

    // Fallback to hardcoded messages
    const fallbackCategory = messageType === 'academic_break' ? 'academic' : 'holiday'
    const fallbackMessage = FALLBACK_MESSAGES[fallbackCategory][workingType]
    return fallbackMessage.replace('{name}', displayName)

  } catch (error) {
    console.error('Error generating message from minimal data:', error)
    // Ultimate fallback
    const isWorking = attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut
    return isWorking ?
      `Working on ${displayName} - Thank you for your dedication!` :
      `Happy ${displayName}! Enjoy your time off!`
  }
}

/**
 * Generate message for enhanced attendance record
 * Uses rich data already collected in the record
 */
export function generateRowMessage(record: MessageGenerationRecord): string | null {
  // PRIORITY 0: Check if it's Friday - ALL Fridays get Friday messages
  if (isFriday(record.date)) {
    return generateFridayMessage(record.attendanceContext, record.date)
  }

  // Priority: Leave > Holiday/Academic Break > Weekend > No Record

  // 1. Leave message
  if (record.leaveInfo && !record.inTime && !record.outTime) {
    return `${record.leaveInfo.label}${record.leaveInfo.reason ? ` - ${record.leaveInfo.reason}` : ''}`
  }

  // 2. Holiday/Academic break message
  if (record.holidayInfo && !record.inTime && !record.leaveInfo) {
    return generateMessageFromMinimalData({
      displayName: record.holidayInfo.name,
      messageType: record.holidayInfo.type === 'academic_break' ? 'academic_break' : 'holiday',
      category: record.holidayInfo.category,
      attendanceContext: record.attendanceContext
    })
  }

  // 3. Weekend message
  if (record.isWeekend && !record.inTime && !record.leaveInfo && !record.holidayInfo) {
    const dayOfWeek = new Date(record.date).toLocaleDateString('en-US', { weekday: 'long' })
    return generateWeekendMessageSync(dayOfWeek, record.attendanceContext)
  }

  // 4. No record message
  if (!record.inTime && !record.outTime && !record.isWeekend && !record.holidayInfo && !record.leaveInfo) {
    const today = new Date().toISOString().split('T')[0]
    if (record.date <= today) {
      return 'No Attendance Record'
    }
  }

  return null
}

// =============================================================================
// EXTERNAL MESSAGE GENERATORS
// =============================================================================

/**
 * Generate holiday message using external message bank
 * Falls back to hardcoded message if external service fails
 */
export async function generateHolidayMessage(
  holidayName: string,
  attendanceContext: AttendanceContext
): Promise<string> {
  try {
    const holidayClassification = classifyHoliday(holidayName)
    const category = holidayClassification.category
    const messageBank = messageBankManager.getMessages(category)

    if (messageBank) {
      const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
      const randomMessage = getRandomMessage(messageBank[messageType])

      if (randomMessage) {
        // Special holidays don't use placeholder replacement
        if (category === 'special') {
          return randomMessage
        }
        // Other holidays use {holiday} placeholder (should be {name} but keeping for compatibility)
        return randomMessage.replace('{holiday}', holidayName)
      }
    }

    // Fallback to default message
    console.warn(`⚠️ Using fallback message for holiday: ${holidayName}`)
    const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
    return FALLBACK_MESSAGES.holiday[messageType].replace('{holiday}', holidayName)

  } catch (error) {
    console.error('❌ Error generating holiday message:', error)
    const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
    return FALLBACK_MESSAGES.holiday[messageType].replace('{holiday}', holidayName)
  }
}

/**
 * Generate weekend message using external message bank
 */
export async function generateWeekendMessage(
  dayOfWeek: string,
  attendanceContext: AttendanceContext
): Promise<string> {
  try {
    // Special case: Use Friday-specific messages for Friday
    const messageCategory = dayOfWeek.toLowerCase() === 'friday' ? 'friday' : 'weekend'
    const messageBank = messageBankManager.getMessages(messageCategory)

    if (messageBank) {
      const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
      const randomMessage = getRandomMessage(messageBank[messageType])

      if (randomMessage) {
        // Friday messages don't need placeholder replacement
        if (messageCategory === 'friday') {
          return randomMessage
        }
        // Other weekend days use {day} placeholder
        return randomMessage.replace('{day}', dayOfWeek)
      }
    }

    // Fallback to default message
    console.warn(`⚠️ Using fallback message for weekend: ${dayOfWeek}`)
    const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
    return FALLBACK_MESSAGES.weekend[messageType].replace('{day}', dayOfWeek)

  } catch (error) {
    console.error('❌ Error generating weekend message:', error)
    const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
    return FALLBACK_MESSAGES.weekend[messageType].replace('{day}', dayOfWeek)
  }
}

/**
 * Generate academic break message using external message bank
 */
export async function generateAcademicBreakMessage(
  breakName: string,
  attendanceContext: AttendanceContext
): Promise<string> {
  try {
    const messageBank = messageBankManager.getMessages('academic')

    if (messageBank) {
      const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
      const randomMessage = getRandomMessage(messageBank[messageType])

      if (randomMessage) {
        return randomMessage.replace('{break}', breakName)
      }
    }

    // Fallback to default message
    console.warn(`⚠️ Using fallback message for academic break: ${breakName}`)
    const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
    return FALLBACK_MESSAGES.academic[messageType].replace('{break}', breakName)

  } catch (error) {
    console.error('❌ Error generating academic break message:', error)
    const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
    return FALLBACK_MESSAGES.academic[messageType].replace('{break}', breakName)
  }
}

/**
 * UNIFIED message generator with external message bank support
 */
export async function generateSpecialDayMessage(
  dateInfo: DateInfo,
  attendanceContext: AttendanceContext
): Promise<string | null> {
  // Priority: Academic Break > Holiday > Weekend
  try {
    if (dateInfo.isAcademicBreak && dateInfo.academicBreakName) {
      return await generateAcademicBreakMessage(dateInfo.academicBreakName, attendanceContext)
    }

    if (dateInfo.isHoliday && dateInfo.holidayName) {
      return await generateHolidayMessage(dateInfo.holidayName, attendanceContext)
    }

    if (dateInfo.isWeekend) {
      return await generateWeekendMessage(dateInfo.dayOfWeek, attendanceContext)
    }

    return null
  } catch (error) {
    console.error('❌ Error in generateSpecialDayMessage:', error)
    return null
  }
}

// =============================================================================
// SYNCHRONOUS VERSIONS (For backward compatibility)
// =============================================================================

/**
 * Synchronous holiday message generator (uses cached messages only)
 * For components that need immediate response
 */
export function generateHolidayMessageSync(
  holidayName: string,
  attendanceContext: AttendanceContext
): string {
  try {
    const holidayClassification = classifyHoliday(holidayName)
    const category = holidayClassification.category
    const messageBank = messageBankManager.getMessages(category)

    if (messageBank) {
      const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
      const randomMessage = getRandomMessage(messageBank[messageType])

      if (randomMessage) {
        // Special holidays don't use placeholder replacement
        if (category === 'special') {
          return randomMessage
        }
        // Other holidays use {holiday} placeholder (should be {name} but keeping for compatibility)
        return randomMessage.replace('{holiday}', holidayName)
      }
    }

    // Fallback to default message
    const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
    return FALLBACK_MESSAGES.holiday[messageType].replace('{holiday}', holidayName)

  } catch (error) {
    console.error('❌ Error in generateHolidayMessageSync:', error)
    const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
    return FALLBACK_MESSAGES.holiday[messageType].replace('{holiday}', holidayName)
  }
}

/**
 * Synchronous weekend message generator
 */
export function generateWeekendMessageSync(
  dayOfWeek: string,
  attendanceContext: AttendanceContext
): string {
  try {
    // Special case: Use Friday-specific messages for Friday
    const messageCategory = dayOfWeek.toLowerCase() === 'friday' ? 'friday' : 'weekend'
    const messageBank = messageBankManager.getMessages(messageCategory)

    if (messageBank) {
      const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
      const randomMessage = getRandomMessage(messageBank[messageType])

      if (randomMessage) {
        // Friday messages don't need placeholder replacement
        if (messageCategory === 'friday') {
          return randomMessage
        }
        // Other weekend days use {day} placeholder
        return randomMessage.replace('{day}', dayOfWeek)
      }
    }

    // Fallback to default message
    const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
    return FALLBACK_MESSAGES.weekend[messageType].replace('{day}', dayOfWeek)

  } catch (error) {
    console.error('❌ Error in generateWeekendMessageSync:', error)
    const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
    return FALLBACK_MESSAGES.weekend[messageType].replace('{day}', dayOfWeek)
  }
}

/**
 * Synchronous academic break message generator (was missing!)
 */
export function generateAcademicBreakMessageSync(
  breakName: string,
  attendanceContext: AttendanceContext
): string {
  return generateMessageFromMinimalData({
    displayName: breakName,
    messageType: 'academic_break',
    category: 'academic',
    attendanceContext
  })
}

/**
 * Synchronous unified message generator
 */
export function generateSpecialDayMessageSync(
  dateInfo: DateInfo,
  attendanceContext: AttendanceContext
): string | null {
  // Priority: Academic Break > Holiday > Weekend
  try {
    if (dateInfo.isAcademicBreak && dateInfo.academicBreakName) {
      const messageBank = messageBankManager.getMessages('academic')
      if (messageBank) {
        const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
        const randomMessage = getRandomMessage(messageBank[messageType])
        if (randomMessage) {
          return randomMessage.replace('{break}', dateInfo.academicBreakName)
        }
      }
      // Fallback
      const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
      return FALLBACK_MESSAGES.academic[messageType].replace('{break}', dateInfo.academicBreakName)
    }

    if (dateInfo.isHoliday && dateInfo.holidayName) {
      return generateHolidayMessageSync(dateInfo.holidayName, attendanceContext)
    }

    if (dateInfo.isWeekend) {
      return generateWeekendMessageSync(dateInfo.dayOfWeek, attendanceContext)
    }

    return null
  } catch (error) {
    console.error('❌ Error in generateSpecialDayMessageSync:', error)
    return null
  }
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Create AttendanceContext from attendance record data
 */
export function createAttendanceContext(record: {
  inTime?: string
  outTime?: string
  status?: string
}): AttendanceContext {
  return {
    hasCheckIn: Boolean(record.inTime),
    hasCheckOut: Boolean(record.outTime),
    isPresent: record.status === 'present' || Boolean(record.inTime || record.outTime)
  }
}

/**
 * Create DateInfo from date string and roster data
 */
export function createDateInfo(
  date: string,
  holidays: Holiday[] = [],
  academicBreaks: AcademicBreak[] = []
): DateInfo {
  const dateObj = new Date(date)
  const dayOfWeek = dateObj.toLocaleDateString('en-US', { weekday: 'long' })
  const isWeekend = dayOfWeek === 'Friday' || dayOfWeek === 'Saturday'

  // Check for holiday
  const holiday = holidays.find(h => h.date === date)

  // Check for academic break
  const academicBreak = academicBreaks.find(ab => {
    const breakStart = new Date(ab.from)
    const breakEnd = new Date(ab.to)
    const checkDate = new Date(date)
    return checkDate >= breakStart && checkDate <= breakEnd
  })

  return {
    date,
    isWeekend,
    isHoliday: Boolean(holiday),
    holidayName: holiday?.name,
    isAcademicBreak: Boolean(academicBreak),
    academicBreakName: academicBreak?.name,
    dayOfWeek
  }
}

/**
 * Refresh message bank (useful for admin interfaces)
 */
export async function refreshMessageBank(): Promise<void> {
  try {
    await messageBankManager.refreshMessages()
    console.log('✅ Message bank refreshed successfully')
  } catch (error) {
    console.error('❌ Failed to refresh message bank:', error)
    throw error
  }
}

/**
 * Get available message categories
 */
export function getAvailableMessageCategories(): string[] {
  return messageBankManager.getAvailableCategories()
}

/**
 * Add new message to external bank (if supported)
 */
export async function addMessage(
  category: string,
  type: 'working' | 'resting',
  message: string
): Promise<void> {
  try {
    await messageBankManager.addMessage(category, type, message)
    console.log(`✅ Message added to ${category}/${type}`)
  } catch (error) {
    console.error('❌ Failed to add message:', error)
    throw error
  }
}
