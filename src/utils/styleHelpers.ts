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
import type { EnhancedAttendanceRecord } from '@/tools/components/types'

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
