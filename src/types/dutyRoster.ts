// This file contains the types for the duty roster data structure
export interface DutyRoster {
  dutyTimes: DutyTime[]
  dailyOverrides: DailyOverride[]
  specialDutys: SpecialDuty[]
  publicHolidays: Holidays[]
  specialHolidays: Holidays[]
  academicBreaks: AcademicBreak[] // ADD: Missing from types but exists in JSON
}

export interface Holidays {
  name: string
  date: string
}

// ADD: Alias for compatibility with holiday helpers
export type Holiday = Holidays

// ADD: Missing academic breaks interface (exists in JSON)
export interface AcademicBreak {
  name: string
  from: string
  to: string
}

export interface SpecialDuty {
  name: string
  time: string
  from: string
  to: string
}

export interface DailyOverride {
  date: string
  EarlyDuty: string[]
}

export interface DutyTime {
  type: string
  time: string
}

// ADD: Helper types for holiday message generation
export interface AttendanceContext {
  hasCheckIn: boolean
  hasCheckOut: boolean
  isPresent: boolean
}

export interface DateInfo {
  date: string
  isWeekend: boolean
  isHoliday: boolean
  holidayName?: string
  isAcademicBreak: boolean
  academicBreakName?: string
  dayOfWeek: string
}
