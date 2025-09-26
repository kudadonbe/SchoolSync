// ========== Punch Types ==========
export type PunchStatus = 0 | 1 | 2 | 3 | 4 | 5
// 0 = IN, 1 = OUT, 2 = Break OUT, 3 = Break IN

// ========== Raw Device Record ==========
export interface AttendanceRecord {
  user_id: string
  date: string // "YYYY-MM-DD"
  time: string // "HH:mm:ss"
  punch_status: PunchStatus
  log_status: number // optional use: duplicate, corrected, flagged
}

// ========== Optional UI-Friendly Display Record ==========
export type DisplayAttendanceStatus =
  | 'CHECK IN'
  | 'CHECK OUT'
  | 'BREAK IN'
  | 'BREAK OUT'
  | 'OVERTIME IN'
  | 'OVERTIME OUT'
  | 'UNKNOWN'

export interface DisplayAttendanceRecord {
  id?: string
  user_id: string
  date: string
  time: string
  status: DisplayAttendanceStatus
}



// ✅ Define Processed Attendance Interface
export interface ProcessedAttendance {
  date: string
  day: string
  firstCheckIn: string
  lastCheckOut: string
  breaks: { time: string; type: BreakType; missing: boolean }[]
  missingCheckIn: boolean
  missingCheckOut: boolean
  isWeekend: boolean
  lateMinutes: number
  isHoliday: boolean
  lastBreakTimes: {
    'BREAK IN': string | null
    'BREAK OUT': string | null
  }
  correctedCheckIn?: boolean
  correctedCheckOut?: boolean
  correctedBreaks?: {
    [time: string]: boolean
  }
  onLeave?: boolean
  absent?: boolean
  rowMessage?: string
  rowMessageType?: string
}

export type RemovedPunchLog = {
  source: 'iclock' | 'correction'
  reason: 'duplicate' | 'cancellation' | 'noise'
  record: DisplayAttendanceRecord
}

export type BreakType = '(IN)' | '(OUT)'
export type BreakPunch = {
  time: string
  type: BreakType
  missing: boolean
}



export interface BreakTime {
  time: string
  type: 'OUT' | 'IN'
  corrected?: boolean
}
