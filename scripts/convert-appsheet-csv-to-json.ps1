# filepath: scripts/convert-appsheet-csv-to-json.ps1
# Convert AppSheet CSV -> JSON suitable for src/data usage.
# Usage: pwsh ./scripts/convert-appsheet-csv-to-json.ps1

$csvPath = 'docs/reserach/AppSheet.ViewData.2025-09-22.csv'
$outPath = 'src/data/moeAppSheetLeaves.json'

if (-not (Test-Path $csvPath)) {
  Write-Error "CSV file not found: $csvPath"
  exit 1
}

# Helper to parse "DD/MM/YYYY" or "DD/MM/YYYY HH:MM:SS" to ISO
function ToIso($s) {
  if ([string]::IsNullOrWhiteSpace($s)) { return $null }
  $txt = $s.Trim()
  $formats = @('dd/MM/yyyy HH:mm:ss','d/M/yyyy HH:mm:ss','dd/MM/yyyy','d/M/yyyy')
  foreach ($f in $formats) {
    try {
      $dt = [datetime]::ParseExact($txt, $f, $null)
      if ($f -like '*HH:mm:ss*') {
        return $dt.ToString('yyyy-MM-ddTHH:mm:ss')
      } else {
        return $dt.ToString('yyyy-MM-dd')
      }
    } catch {
      # ignore parse errors
    }
  }
  return $txt
}

# Import CSV (handles quoted headers)
$rows = Import-Csv -Path $csvPath

$mapped = $rows | ForEach-Object {
  [PSCustomObject]@{
    RequestId                = $_.'Request ID'
    IdNumber                 = $_.'ID/Passport No.'
    StaffName                = $_.'Staff Name'
    Designation              = $_.'Designation'
    StaffDomain              = $_.'Staff Domain'
    Session                  = $_.'Session'
    LeaveType                = $_.'Leave Type'
    Status                   = $_.'Status'
    RequestedBy              = $_.'Requested By'
    RequestedOn              = ToIso $_.'Requested On'
    ImmediateSupervisor      = $_.'Immediate Supervisor'
    ApprovedBy               = $_.'Approved By'
    ApprovedOn               = ToIso $_.'Approved On'
    CompletedBy              = $_.'Completed By'
    CompletedOn              = ToIso $_.'Completed On'
    Attachment               = $_.'Attachment'
    StartDate                = ToIso $_.'Adjustment Start Date'
    EndDate                  = ToIso $_.'End Date'
    DurationDays             = $_.'Duration (Days)'
    Reason                   = $_.'Reason'
    TimeInformedSupervisor   = $_.'Time Informed Supervisor'
    ClockedInTime            = $_.'Clocked In Time'
    RejectReason             = $_.'Reject Reason'
    LastModified             = ToIso $_.'Last Modified'
    MyDomain                 = $_.'MyDomain'
    MyEmailName              = $_.'MyEmailName'
    EmploymentType           = $_.'Employment Type'
    StaffCategory            = $_.'Staff Category'
    SchoolName               = $_.'School Name'
    IsLeadingTeacher         = $_.'Is Leading Teacher?'
    ImmediateSupervisorName  = $_.'Immediate Supervisor Name'
    SchoolGSCode             = $_.'School GS Code'
    Grades                   = $_.'Grades'
    GeneratedChit            = $_.'GeneratedChit'
  }
}

# Ensure output dir exists
$outDir = Split-Path $outPath
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force | Out-Null }

# Write pretty JSON
$mapped | ConvertTo-Json -Depth 8 | Out-File -FilePath $outPath -Encoding utf8

Write-Host "Wrote $($mapped.Count) records to $outPath"
