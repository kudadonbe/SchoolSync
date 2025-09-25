/**
 * Enhanced Message Generator with External Message Bank Support
 * Integrates with multiple message sources (JSON, API, Firebase)
 */

import { messageBankManager } from '@/services/messageBankService'
import type { AttendanceContext, DateInfo, Holiday, AcademicBreak } from '@/types/dutyRoster'

// =============================================================================
// HOLIDAY CLASSIFICATIONS - Maps actual holiday names to categories
// =============================================================================

const HOLIDAY_CLASSIFICATIONS: Record<string, string> = {
  // Eid celebrations
  'eid-ul fithr': 'eid',
  'eid-ul al\'haa': 'eid',
  'eid-ul al\'haa - day 1': 'eid',
  'on the occasion of eid-ul fithr': 'eid',
  'on the occasion of eid-ul al\'haa': 'eid',

  // Ramadan period
  'last 23 days of ramadan': 'ramadan',
  'last 24 days of ramadan': 'ramadan',
  'last 25 days of ramadan': 'ramadan',
  'last 26 days of ramadan': 'ramadan',
  'last 27 days of ramadan': 'ramadan',
  'last 28 days of ramadan': 'ramadan',
  'last 29 days of ramadan': 'ramadan',

  // Other Islamic holidays
  'yaum al-arafah': 'islamic',
  'milad un nabi': 'islamic',
  'hijri new year': 'islamic',
  'the day maldives embraced islam': 'islamic',

  // National holidays
  'independence day': 'national',
  'on the occasion of independence day': 'national',
  'national day': 'national',
  'republic day': 'national',
  'victory day': 'national',

  // Presidential special offers
  'president\'s special offer': 'presidential',
  'president\'s special offer after eid al-fitr': 'presidential',
  'president\'s special offer after independence day occasion': 'presidential',

  // General holidays
  'new year\'s day': 'general',
  'labour day': 'general'
}

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

function classifyHoliday(holidayName: string): string {
  const normalized = holidayName.toLowerCase()
  return HOLIDAY_CLASSIFICATIONS[normalized] || 'general'
}

function getRandomMessage(messages: string[]): string {
  if (messages.length === 0) return ''
  return messages[Math.floor(Math.random() * messages.length)]
}

// =============================================================================
// FALLBACK MESSAGES (Used when external service fails)
// =============================================================================

const FALLBACK_MESSAGES = {
  holiday: {
    working: 'Working on {holiday} - Thank you for your dedication!',
    resting: 'Happy {holiday}! Enjoy your well-deserved rest!'
  },
  weekend: {
    working: '{day} overtime - Thank you for your commitment!',
    resting: 'Happy {day}! Enjoy your time off!'
  },
  academic: {
    working: 'Working during {break} - Your dedication is appreciated!',
    resting: '{break} - Enjoy your break!'
  }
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
    const category = classifyHoliday(holidayName)
    const messageBank = messageBankManager.getMessages(category)

    if (messageBank) {
      const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
      const randomMessage = getRandomMessage(messageBank[messageType])

      if (randomMessage) {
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
    const messageBank = messageBankManager.getMessages('weekend')

    if (messageBank) {
      const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
      const randomMessage = getRandomMessage(messageBank[messageType])

      if (randomMessage) {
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
    const category = classifyHoliday(holidayName)
    const messageBank = messageBankManager.getMessages(category)

    if (messageBank) {
      const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
      const randomMessage = getRandomMessage(messageBank[messageType])

      if (randomMessage) {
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
    const messageBank = messageBankManager.getMessages('weekend')

    if (messageBank) {
      const messageType = (attendanceContext.isPresent || attendanceContext.hasCheckIn || attendanceContext.hasCheckOut) ? 'working' : 'resting'
      const randomMessage = getRandomMessage(messageBank[messageType])

      if (randomMessage) {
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
