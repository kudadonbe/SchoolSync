// Types for the `src/data/moeAppSheetLeaves.json` produced by the CSV converter.

// ISO date string used for parsed date fields (date-only or datetime in ISO)
export type ISODateString = string

// Raw record shape as produced by the PowerShell converter (field names match JSON)
export interface AppSheetLeaveRecord {
  RequestId: string
  IdNumber: string
  StaffName: string
  Designation: string
  StaffDomain: string
  Session: string
  LeaveType: string
  Status: string
  RequestedBy: string
  RequestedOn?: ISODateString | null
  ImmediateSupervisor?: string
  ApprovedBy?: string
  ApprovedOn?: ISODateString | null
  CompletedBy?: string
  CompletedOn?: ISODateString | null
  Attachment?: string
  StartDate?: ISODateString | null
  EndDate?: ISODateString | null
  DurationDays?: string | number | null
  Reason?: string
  TimeInformedSupervisor?: string
  ClockedInTime?: string
  RejectReason?: string
  LastModified?: ISODateString | null
  MyDomain?: string
  MyEmailName?: string
  EmploymentType?: string
  StaffCategory?: string
  SchoolName?: string
  IsLeadingTeacher?: string
  ImmediateSupervisorName?: string
  SchoolGSCode?: string
  Grades?: string
  GeneratedChit?: string
}

// A small enum-ish mapping for Status to keep usage consistent in code
export type AppSheetLeaveStatus = 'Complete' | 'Reject' | 'Pending' | string

