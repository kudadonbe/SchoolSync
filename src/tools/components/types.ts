// Shared row class helper for attendance views
import type { AttendanceCorrectionLog } from '@/types'

// Interface for break times
export interface BreakTime {
  time: string
  type: 'OUT' | 'IN'
  corrected?: boolean
}

// Enhanced attendance record interface
export interface EnhancedAttendanceRecord {
  date: string
  status: 'present' | 'absent' | 'leave' | 'holiday' | 'late' | 'weekend' | 'future' | 'no_record'
  inTime?: string
  outTime?: string
  workingHours?: string
  lateMinutes: number
  earlyMinutes: number
  isHoliday: boolean
  isWeekend?: boolean
  breaks: BreakTime[]
  correctedIn?: boolean
  correctedOut?: boolean
  leaveInfo?: {
    type: string
    label: string
    duration?: number
    reason?: string
  }
  corrections?: AttendanceCorrectionLog[]
  correctionMessages?: string[]
  attendanceLog?: {
    id?: string
    user_id: string
    date: string
    time: string
    status: string
  }
  rowMessage?: string
  rowMessageType?: 'leave' | 'absent' | 'holiday' | 'no_record'
}
