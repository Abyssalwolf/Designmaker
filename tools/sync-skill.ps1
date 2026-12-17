# Copies the Designmaker knowledge base into the skill's references folder
# and reports token-budget telemetry for SKILL.md and all Mode Playbooks.
# Run from the repository root:  powershell -ExecutionPolicy Bypass -File tools/sync-skill.ps1
# The knowledge base (01-..08- folders + INDEX.md + SOURCES.md) is the source of truth;
# designmaker\references is generated — edit the originals, then re-run this.

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$skillDir = Join-Path $root 'designmaker'
$refs = Join-Path $skillDir 'references'

if (Test-Path $refs) { Remove-Item -Recurse -Force $refs }
New-Item -ItemType Directory -Force $refs | Out-Null

$folders = '01-ai-design-problem', '02-color', '03-award-winning-web', '04-craft', '05-process', '06-content', '07-product-ui', '08-brownfield-and-systems'
foreach ($f in $folders) {
    Copy-Item -Recurse (Join-Path $root $f) (Join-Path $refs $f)
}
Copy-Item (Join-Path $root 'SOURCES.md') (Join-Path $refs 'SOURCES.md')
Copy-Item (Join-Path $root 'INDEX.md') (Join-Path $refs 'INDEX.md')

$refFiles = Get-ChildItem -Recurse -File $refs
$refCount = $refFiles.Count
$refBytes = ($refFiles | Measure-Object Length -Sum).Sum
$refTokens = [math]::Round($refBytes / 4)
Write-Output "Synced $refCount files into $refs ($refBytes bytes, ~$refTokens tokens total library)"

# Token budget telemetry & ceiling guard
$skillPath = Join-Path $skillDir 'SKILL.md'
$skillBytes = (Get-Item $skillPath).Length
$skillTokens = [math]::Round($skillBytes / 4)
$skillStatus = if ($skillTokens -gt 3500) { '[BUDGET WARNING > 3500]' } else { '[OK <= 3500]' }
Write-Output ("  SKILL.md: $skillBytes bytes (~$skillTokens tokens) $skillStatus")

$playbooksDir = Join-Path $skillDir 'playbooks'
if (Test-Path $playbooksDir) {
    Get-ChildItem -File $playbooksDir -Filter '*.md' | Sort-Object Name | ForEach-Object {
        $tok = [math]::Round($_.Length / 4)
        $st = if ($tok -gt 3000) { '[BUDGET WARNING > 3000]' } else { '[OK <= 3000]' }
        Write-Output ("  playbooks/$($_.Name): $($_.Length) bytes (~$tok tokens) $st")
    }
}
