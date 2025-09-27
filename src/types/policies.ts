
/**
 * Policy for handling missing punches (CSC, school, or custom)
 */
export type MissingPunchPolicy = 'flag' | 'ignore' | 'auto-fill' | 'notify'

/**
 * CSC Regulation Policy (Maldives Civil Service Commission)
 */
export interface CSCRegulation {
  code: string
  description: string
  effectiveFrom: string // YYYY-MM-DD
  effectiveTo?: string // YYYY-MM-DD
  referenceUrl?: string
}

/**
 * Break Policy: rules for breaks, durations, fines, etc.
 */
export interface BreakPolicy {
  maxMinutes: number
  applyFineForExcess: boolean
  finePerMinute?: number
  allowedBreaksPerDay?: number
}

/**
 * Duty Schedule: regular, override, special duties
 */
export interface DutySchedule {
  regularDuty: {
    start: string // HH:mm
    end: string // HH:mm
  }
  overrides?: Array<{
    date: string // YYYY-MM-DD
    start: string
    end: string
    reason?: string
  }>
  specialDuties?: Array<{
    name: string
    start: string
    end: string
    from: string // YYYY-MM-DD
    to: string // YYYY-MM-DD
  }>
}

/**
 * Attendance Rules: late, punch, absence, etc.
 */
export interface AttendanceRules {
  late: {
    finePerMinute: number
    gracePeriodMinutes: number
  }
  punch: {
    duplicateThresholdMinutes: number
    missingPunchPolicy: MissingPunchPolicy
  }
  absence: {
    maxAbsents: number
    notifyOnAbsence: boolean
  }
}

/**
 * Deduction Policy: fines, salary deductions, etc.
 */
export interface DeductionPolicy {
  type: 'fine' | 'salary' | 'leave' | 'other'
  amount: number
  reason?: string
  appliesTo: 'late' | 'absence' | 'break' | 'other'
}

/**
 * Exception Policy: holidays, academic breaks, special cases
 */
export interface ExceptionPolicy {
  holidays: Array<{ name: string; date: string }>
  academicBreaks?: Array<{ name: string; from: string; to: string }>
  specialCases?: Array<{ name: string; date: string; description?: string }>
}

/**
 * Departure Policy: rules for early/late departure
 */
export interface DeparturePolicy {
  earlyDepartureAllowed: boolean
  lateDepartureAllowed: boolean
  finePerMinuteEarly?: number
  finePerMinuteLate?: number
}

/**
 * Modular Attendance Policy: combines all sub-policies
 */
export interface ModularAttendancePolicy {
  cscRegulation?: CSCRegulation
  breakPolicy?: BreakPolicy
  dutySchedule?: DutySchedule
  attendanceRules?: AttendanceRules
  deductionPolicies?: DeductionPolicy[]
  exceptionPolicy?: ExceptionPolicy
  departurePolicy?: DeparturePolicy
  leaveLimits?: {
    slForm?: number
    slMc?: number
    frl?: number
    annualLeave?: number
    hajjLeave?: number
    umraLeave?: number
    nopayLeave?: number | null
    specialLeave?: number | null
    absents?: number | null
    daysAttended?: number | null
  }
}

/**
 * Backward compatibility: keep AttendancePolicyGrouped for legacy usage
 */
export interface AttendancePolicyGrouped {
  late: {
    fine_per_minute: number
    grace_period_minutes: number
  }
  break: {
    max_minutes: number
    apply_fine_for_excess: boolean
  }
  punch: {
    duplicate_threshold_minutes: number
    missing_punch_policy: MissingPunchPolicy
  }
  leave_limits: {
    sl_form: number
    sl_mc: number
    frl: number
    annual_leave: number
    hajj_leave: number
    umra_leave: number
    nopay_leave: number | null
    special_leave: number | null
    absents: number | null
    days_attended: number | null
  }
}
