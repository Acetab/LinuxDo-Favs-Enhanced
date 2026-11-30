param(
    [string]$Message = "",
    [switch]$BumpPatch
)

$ErrorActionPreference = "Stop"
$RepoDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ScriptPath = Join-Path $RepoDir "linux-do-favorites.user.js"

Set-Location $RepoDir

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
if (-not $status) {
    Write-Host "工作区没有改动，无需提交。" -ForegroundColor Yellow
    exit 0
}

if (-not $Message) {
    $verMatch = Select-String -Path $ScriptPath -Pattern '^// @version\s+(\S+)' | Select-Object -First 1
    $ver = if ($verMatch) { $verMatch.Matches[0].Groups[1].Value } else { "update" }
    $Message = "Release $ver"
}

Write-Host "2/3 提交改动: $Message" -ForegroundColor Cyan
git add -A
git commit -m $Message
if ($LASTEXITCODE -ne 0) {
    throw "git commit 失败。"
}

Write-Host "3/3 推送到 origin/main..." -ForegroundColor Cyan
git push origin main
if ($LASTEXITCODE -ne 0) {
    throw "git push 失败。"
}

Write-Host "发布完成!" -ForegroundColor Green
