# dsh-cyberpunk-style — maximise the DSH main window once it becomes visible.
#
# Why this is more than one ShowWindow call: DSH creates its window hidden
# (`show: false`) and shows it a moment later, and SW_MAXIMIZE on a hidden
# window does nothing. So the helper waits for a *visible* window, maximises
# it, then keeps watching for a few seconds — if the app shows (or restores)
# the window in normal state afterwards, it is maximised again.
#
# Parameters are passed by the host half:
#   -Log     file to append progress lines to (may be empty)
#   -Process process name of the desktop executable (default: DeepSeek Harness)
param(
  [string]$Log = "",
  [string]$Process = "DeepSeek Harness"
)

$ErrorActionPreference = 'Continue'

Add-Type -Namespace Cp2077 -Name Win32 -MemberDefinition @'
[DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
[DllImport("user32.dll")] public static extern bool IsZoomed(IntPtr hWnd);
[DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
[DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
'@

function Note([string]$text) {
  if ($Log -ne '') {
    try { ((Get-Date -Format 'HH:mm:ss') + '  ' + $text) | Add-Content -Path $Log -Encoding UTF8 } catch { }
  }
}

function Find-DshWindow {
  $all = @(Get-Process -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 -and $_.ProcessName -eq $Process })
  foreach ($p in $all) {
    if ([Cp2077.Win32]::IsWindowVisible($p.MainWindowHandle)) { return $p }
  }
  return $null
}

function Maximize-Dsh {
  $p = Find-DshWindow
  if ($null -eq $p) { return $false }
  $h = $p.MainWindowHandle
  if ([Cp2077.Win32]::IsZoomed($h)) { Note ('already maximized pid=' + $p.Id); return $true }
  $null = [Cp2077.Win32]::ShowWindow($h, 9)
  $null = [Cp2077.Win32]::ShowWindow($h, 3)
  $null = [Cp2077.Win32]::SetForegroundWindow($h)
  Start-Sleep -Milliseconds 260
  $ok = [Cp2077.Win32]::IsZoomed($h)
  Note ('maximize pid=' + $p.Id + ' ok=' + $ok + ' target=' + $Process)
  return $ok
}

Note ('helper start target=' + $Process)
$done = $false
for ($i = 0; $i -lt 120; $i++) {
  if (Maximize-Dsh) { $done = $true; break }
  Start-Sleep -Milliseconds 500
}
if (-not $done) { Note ('no visible window within 60s (target=' + $Process + ')'); exit 1 }
for ($j = 0; $j -lt 20; $j++) {
  Start-Sleep -Milliseconds 300
  $p = Find-DshWindow
  if ($null -eq $p) { continue }
  if (-not [Cp2077.Win32]::IsZoomed($p.MainWindowHandle)) {
    $null = [Cp2077.Win32]::ShowWindow($p.MainWindowHandle, 3)
    Note ('re-maximized after revert pid=' + $p.Id)
  }
}
Note 'helper done'
exit 0
