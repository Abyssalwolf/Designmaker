# Copies the Designmaker knowledge base into the skill's references folder.
# Run from the repository root:  powershell -ExecutionPolicy Bypass -File tools/sync-skill.ps1
# (it locates the repository from its own path, so any working directory works)
# The knowledge base (01-…05- folders + SOURCES.md) is the source of truth;
# designmaker\references is generated — edit the originals, then re-run this.

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$refs = Join-Path $root 'designmaker/references'

if (Test-Path $refs) { Remove-Item -Recurse -Force $refs }
New-Item -ItemType Directory -Force $refs | Out-Null

$folders = '01-ai-design-problem', '02-color', '03-award-winning-web', '04-craft', '05-process'
foreach ($f in $folders) {
    Copy-Item -Recurse (Join-Path $root $f) (Join-Path $refs $f)
}
Copy-Item (Join-Path $root 'SOURCES.md') (Join-Path $refs 'SOURCES.md')

$count = (Get-ChildItem -Recurse -File $refs).Count
Write-Output "Synced $count files into $refs"
