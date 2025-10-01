// This file contains the types for the duty roster data structure
export interface DutyRoster {
  dutyTimes: DutyTime[]
  dailyOverrides: DailyOverride[]
  specialDutys: SpecialDuty[]
  workSchedulePolicies: WorkSchedulePolicy[] // NEW: Government-mandated schedule adjustments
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
  outTime?: string
  duration?: number
}

// NEW: Government-mandated work schedule policies (e.g., Ramadan working hours)
export interface WorkSchedulePolicy {
  name: string                    // "Ramadan Working Hours"
  type: 'religious_observance' | 'government_mandate' | 'seasonal_adjustment' | 'emergency_protocol'
  from: string                    // "2025-03-01" (ISO date)
  to: number                      // "2025-04-06" (ISO date)
  workingHours: number           // 4 (hours per day)
  startTime?: string             // "09:00" (optional override)
  endTime?: string               // "13:00" (optional override)
  appliesTo: 'all_staff' | 'academic_only' | 'admin_only' | 'specific_staff'
  mandatedBy: 'government' | 'school_board' | 'emergency_authority'
  description?: string           // Optional explanation
  overridesWeekends?: boolean    // Does this policy apply even on weekends?
  overridesHolidays?: boolean    // Does this policy apply even on public holidays?
}

export interface DailyOverride {
  date: string
  EarlyDuty: string[]
  AcademicDuty?: string[]
  DefaultSchedule?: string[]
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
