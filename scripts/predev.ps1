$port = 4000
$runtimeDir = Join-Path $PSScriptRoot '..\server\.runtime'
$pidFile = Join-Path $runtimeDir 'backend.pid'

if (!(Test-Path $runtimeDir)) {
    New-Item -ItemType Directory -Path $runtimeDir -Force | Out-Null
}

$connection = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue |
    Select-Object -First 1

if (!$connection) {
    if (Test-Path $pidFile) {
        Remove-Item -LiteralPath $pidFile -Force
    }
    exit 0
}

$portPid = $connection.OwningProcess
$pidFilePid = $null

if (Test-Path $pidFile) {
    $pidFilePid = [int](Get-Content -LiteralPath $pidFile -Raw).Trim()
}

if ($pidFilePid -eq $portPid) {
    Stop-Process -Id $portPid -Force
    for ($i = 0; $i -lt 50; $i++) {
        if (!(Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue)) {
            break
        }
        Start-Sleep -Milliseconds 100
    }
    Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue
    Write-Host "Stopped previous Imagify backend process $portPid."
    exit 0
}

if ($pidFilePid) {
    Write-Host "Port $port is occupied by PID $portPid, but backend PID file points to $pidFilePid."
} else {
    Write-Host "Port $port is occupied by unknown process PID $portPid."
}
Write-Host "Stop that process manually, then run npm run dev again."
exit 1
