param(
    [string]$Message = "",
    [string]$Branch = "main",
    [switch]$BumpPatch
)

$ErrorActionPreference = "Stop"
$RepoDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ScriptPath = Join-Path $RepoDir "linux-do-favorites.user.js"

Set-Location $RepoDir

$currentBranch = (git rev-parse --abbrev-ref HEAD).Trim()
if ($currentBranch -ne $Branch) {
    throw "当前分支为 '$currentBranch'，与目标发布分支 '$Branch' 不一致。请先切换到 '$Branch' 或传入 -Branch $currentBranch。"
}

if ($BumpPatch) {
    $text = [IO.File]::ReadAllText($ScriptPath, [Text.UTF8Encoding]::new($false))
    $m = [regex]::Match($text, '(?m)^// @version[ \t]+(\d+)\.(\d+)\.(\d+)[ \t]*(?=\r?$)')
    if (-not $m.Success) {
        throw "无法在脚本头部找到语义化版本号 (@version x.y.z)"
    }
    $nextVer = "$($m.Groups[1].Value).$($m.Groups[2].Value).$([int]$m.Groups[3].Value + 1)"
    $updated = $text.Substring(0, $m.Index) + "// @version      $nextVer" + $text.Substring($m.Index + $m.Length)
    [IO.File]::WriteAllText($ScriptPath, $updated, [Text.UTF8Encoding]::new($false))
    Write-Host "已递增版本号至 $nextVer" -ForegroundColor Cyan
}

Write-Host "1/3 执行语法检查..." -ForegroundColor Cyan
node --check $ScriptPath
if ($LASTEXITCODE -ne 0) {
    throw "语法检查未通过，已中止发布。"
}

$status = git status --porcelain
if ($status) {
    if (-not $Message) {
        $verMatch = Select-String -Path $ScriptPath -Pattern '^// @version\s+(\S+)' | Select-Object -First 1
        $ver = if ($verMatch) { $verMatch.Matches[0].Groups[1].Value } else { "update" }
        $Message = "Release $ver"
    }
    Write-Host "2/3 提交改动到 '$Branch': $Message" -ForegroundColor Cyan
    git add -A
    git commit -m $Message
    if ($LASTEXITCODE -ne 0) {
        throw "git commit 失败。"
    }
} else {
    Write-Host "2/3 工作区无未提交改动，检查是否有待推送提交..." -ForegroundColor Yellow
}

$remoteRef = "origin/$Branch"
$hasRemoteRef = $true
git rev-parse --verify --quiet $remoteRef *> $null
if ($LASTEXITCODE -ne 0) {
    $hasRemoteRef = $false
}

if (-not $hasRemoteRef) {
    Write-Host "3/3 远端尚无 '$remoteRef'，推送并建立上游跟踪..." -ForegroundColor Cyan
    git push -u origin $Branch
    if ($LASTEXITCODE -ne 0) {
        throw "git push 失败。"
    }
    Write-Host "发布完成!" -ForegroundColor Green
    exit 0
}

$counts = ((git rev-list --left-right --count "$remoteRef...HEAD").Trim()) -split '\s+'
$behindCount = [int]$counts[0]
$aheadCount = [int]$counts[1]

if ($aheadCount -gt 0 -and $behindCount -gt 0) {
    throw "本地分支 '$Branch' 领先 $aheadCount 个提交且落后 $behindCount 个提交，请先执行 git pull --rebase 同步后再发布。"
} elseif ($aheadCount -gt 0) {
    Write-Host "3/3 推送 $aheadCount 个提交到 origin/$Branch..." -ForegroundColor Cyan
    git push origin $Branch
    if ($LASTEXITCODE -ne 0) {
        throw "git push 失败。"
    }
    Write-Host "发布完成!" -ForegroundColor Green
} elseif ($behindCount -gt 0) {
    Write-Host "3/3 本地分支 '$Branch' 落后 origin/$Branch $behindCount 个提交，请先执行 git pull 同步，未执行推送。" -ForegroundColor Yellow
} else {
    Write-Host "3/3 本地分支 '$Branch' 与 origin/$Branch 已同步，无需推送。" -ForegroundColor Yellow
}
