export * from './attendanceHelpers'
export * from './stringHelpers.ts'
export * from './dateHelpers.ts'
export * from './leaveHelpers'
export * from './styleHelpers'
export * from './userHelpers'
// Skip holidayHelpers to avoid conflicts with externalMessageGenerator
// Main message generator with external message bank support (consolidated)
export {
  // Async versions (external message bank)
  generateHolidayMessage,
  generateWeekendMessage,
  generateAcademicBreakMessage,
  generateSpecialDayMessage,
  // Sync versions (cached messages)
  generateHolidayMessageSync,
  generateWeekendMessageSync,
  generateSpecialDayMessageSync,
  // Utility functions
  createAttendanceContext,
  createDateInfo,
  refreshMessageBank,
  addMessage,
  getAvailableMessageCategories
} from './externalMessageGenerator'
