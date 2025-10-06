// Icon composable for SchoolSync
// Provides consistent access to Heroicons and custom SVG icons
//
// ICON USAGE GUIDELINES:
// =====================
// 1. PRIORITY: Use Heroicons first, custom SVGs only when needed
// 2. NO EMOJIS: Never use emojis in production UI - use proper SVG icons
// 3. CUSTOM SVGS: Save in src/assets/icons/ with descriptive names
// 4. THEMING: Ensure all icons support currentColor for dark mode
// 5. ACCESSIBILITY: Add aria-labels for standalone icons
// 6. CONSISTENCY: Use standard sizes (h-4 w-4, h-5 w-5, h-6 w-6)

// Heroicons imports
import {
  UserGroupIcon,
  AcademicCapIcon,
  CurrencyDollarIcon,
  ChatBubbleLeftRightIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  ArrowRightIcon,
  CheckIcon,
  StarIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  LanguageIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/vue/24/outline'

import {
  StarIcon as StarSolidIcon,
} from '@heroicons/vue/24/solid'

// Custom SVG icon imports
import SchoolBuildingIcon from '@/assets/icons/school-building.svg'
import AttendanceCheckIcon from '@/assets/icons/attendance-check.svg'
import GradeExcellenceIcon from '@/assets/icons/grade-excellence.svg'
import QualityAssuranceIcon from '@/assets/icons/quality-assurance.svg'
import SchoolSyncLogoIcon from '@/assets/icons/schoolsync-logo.svg'
import FacebookIcon from '@/assets/icons/facebook.svg'
import InstagramIcon from '@/assets/icons/instagram.svg'
import XTwitterIcon from '@/assets/icons/x-twitter.svg'

export const useIcons = () => {
  // Heroicons mapping
  const heroIcons = {
    // User and people icons
    users: UserGroupIcon,
    'user-group': UserGroupIcon,

    // Education icons
    'academic-cap': AcademicCapIcon,

    // Finance icons
    'currency-dollar': CurrencyDollarIcon,

    // Communication icons
    'chat-bubble-left-right': ChatBubbleLeftRightIcon,

    // Calendar and time icons
    'calendar-days': CalendarDaysIcon,

    // Analytics icons
    'chart-bar': ChartBarIcon,

    // Actions
    'arrow-right': ArrowRightIcon,
    check: CheckIcon,

    // Rating
    star: StarIcon,
    'star-solid': StarSolidIcon,

    // Contact
    envelope: EnvelopeIcon,
    phone: PhoneIcon,
    'map-pin': MapPinIcon,
    language: LanguageIcon,

    // Navigation
    'bars-3': Bars3Icon,
    'x-mark': XMarkIcon,
    'chevron-down': ChevronDownIcon,
    'arrow-right-on-rectangle': ArrowRightOnRectangleIcon,
  }

  // Custom SVG icons mapping
  const customIcons = {
    'school-building': SchoolBuildingIcon,
    'attendance-check': AttendanceCheckIcon,
    'grade-excellence': GradeExcellenceIcon,
    'quality-assurance': QualityAssuranceIcon,
    'schoolsync-logo': SchoolSyncLogoIcon,
    facebook: FacebookIcon,
    instagram: InstagramIcon,
    'x-twitter': XTwitterIcon,
  }

  // Get icon component by name
  const getIcon = (iconName: string) => {
    // Try Heroicons first
    if (heroIcons[iconName as keyof typeof heroIcons]) {
      return heroIcons[iconName as keyof typeof heroIcons]
    }

    // Fall back to custom icons
    if (customIcons[iconName as keyof typeof customIcons]) {
      return customIcons[iconName as keyof typeof customIcons]
    }

    // Return null if icon not found
    console.warn(`Icon "${iconName}" not found in heroIcons or customIcons`)
    return null
  }

  // Check if icon exists
  const hasIcon = (iconName: string): boolean => {
    return !!(heroIcons[iconName as keyof typeof heroIcons] || customIcons[iconName as keyof typeof customIcons])
  }

  // Get available icon names
  const getAvailableIcons = () => {
    return {
      heroIcons: Object.keys(heroIcons),
      customIcons: Object.keys(customIcons)
    }
  }

  return {
    getIcon,
    hasIcon,
    getAvailableIcons,
    heroIcons,
    customIcons
  }
}

// Icon name type for TypeScript
export type IconName =
  | 'users' | 'user-group'
  | 'academic-cap'
  | 'currency-dollar'
  | 'chat-bubble-left-right'
  | 'calendar-days'
  | 'chart-bar'
  | 'arrow-right'
  | 'check'
  | 'star' | 'star-solid'
  | 'envelope' | 'phone' | 'map-pin' | 'language'
  | 'bars-3' | 'x-mark' | 'chevron-down' | 'arrow-right-on-rectangle'
  | 'school-building' | 'attendance-check' | 'grade-excellence' | 'quality-assurance' | 'schoolsync-logo'
  | 'facebook' | 'instagram' | 'x-twitter'
