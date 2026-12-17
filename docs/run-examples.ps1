# run-examples.ps1 — run the filled prompts against a real LLM, keep raw outputs.
#
# Each file in docs\filled-prompts\*.txt is one filled prompt (the pack's
# prompt template with placeholders replaced — see examples\*.md). This
# script POSTs each one to the radiance chat-completions endpoint, saves
# choices[0].message.content verbatim to docs\raw-outputs\<name>.raw.txt,
# and writes a manifest.json with the run metadata (model, temperature,
# tokens, word count, timestamp).
#
# Usage (PowerShell 5.1+, needs $env:RADIANCE_API_KEY):
#   powershell -ExecutionPolicy Bypass -File docs\run-examples.ps1
#   powershell -ExecutionPolicy Bypass -File docs\run-examples.ps1 -Model qwen4-35b-a3b -Temperature 0.6
#   powershell -ExecutionPolicy Bypass -File docs\run-examples.ps1 -Include 02   # re-run one prompt only
#
# manifest.json is merged per file: a re-run replaces that file's entry and
# keeps the others.
#
# Reproducibility note: outputs are stochastic. Re-running changes the text;
# the committed raw-outputs\ are the record of the 2026-12-18 verification
# run quoted in the examples' "Verification" sections.

[CmdletBinding()]
param(
    [string]$Endpoint = 'http://100.120.110.29:8000/v1/chat/completions',
    [string]$Model = 'qwen3.8-next-flash',
    [double]$Temperature = 0.7,
    [string[]]$Include = @()
)

$ErrorActionPreference = 'Stop'
if (-not $env:RADIANCE_API_KEY) { throw 'RADIANCE_API_KEY is not set.' }

$root    = Split-Path $PSScriptRoot -Parent
$inDir   = Join-Path $PSScriptRoot 'filled-prompts'
$outDir  = Join-Path $PSScriptRoot 'raw-outputs'
New-Item -ItemType Directory -Path $outDir -Force | Out-Null

$utf8 = New-Object System.Text.UTF8Encoding $false
$manifestPath = Join-Path $outDir 'manifest.json'

# Start from the existing manifest so a targeted re-run (-Include) keeps the
# other files' entries; this run's entries replace theirs by file name.
$manifest = @()
if (Test-Path $manifestPath) {
    $prev = Get-Content $manifestPath -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($prev) { $manifest = @($prev) }
}

$targets = Get-ChildItem $inDir -Filter '*.txt' | Sort-Object Name
if ($Include.Count -gt 0) {
    $targets = @($targets | Where-Object {
        $n = $_.BaseName
        @($Include | Where-Object { $n -like ($_ + '*') }).Count -gt 0
    })
}
if ($targets.Count -eq 0) { throw 'No filled-prompt files matched -Include.' }

foreach ($f in $targets) {
    $name = $f.BaseName
    $prompt = [IO.File]::ReadAllText($f.FullName, [Text.Encoding]::UTF8)

    $body = @{
        model       = $Model
        temperature = $Temperature
        messages    = @(@{ role = 'user'; content = $prompt })
    } | ConvertTo-Json -Depth 6

    # PS 5.1 trap: inline JSON with quotes/newlines survives better as a
    # file body than as an inline -Body argument (C-011 family).
    $tmpJson = Join-Path $env:TEMP ("awp-run-" + $name + ".json")
    [IO.File]::WriteAllText($tmpJson, $body, $utf8)

    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    $resp = Invoke-WebRequest $Endpoint -Method Post -InFile $tmpJson `
        -ContentType 'application/json' `
        -Headers @{ Authorization = ("Bearer " + $env:RADIANCE_API_KEY) } `
        -UseBasicParsing -TimeoutSec 180
    $sw.Stop()

    $json = $resp.Content | ConvertFrom-Json
    $text = $json.choices[0].message.content

    $outFile = Join-Path $outDir ($name + '.raw.txt')
    [IO.File]::WriteAllText($outFile, $text, $utf8)

    $words = @($text -split '\s+' | Where-Object { $_ }).Count
    $entry = [pscustomobject]@{
        file              = ($name + '.raw.txt')
        model             = $Model
        temperature       = $Temperature
        ran_at            = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss zzz")
        elapsed_seconds   = [Math]::Round($sw.Elapsed.TotalSeconds, 1)
        prompt_tokens     = $json.usage.prompt_tokens
        completion_tokens = $json.usage.completion_tokens
        words_total       = $words
    }
    $kept = @($manifest | Where-Object { $_.file -ne $entry.file })
    $manifest = $kept + $entry
    Write-Host ($name + " : " + $words + " words total, " + [Math]::Round($sw.Elapsed.TotalSeconds, 1) + "s -> " + $outFile)
}

$manifest = @($manifest | Sort-Object file)
$manifestJson = $manifest | ConvertTo-Json -Depth 4
[IO.File]::WriteAllText($manifestPath, $manifestJson, $utf8)
Write-Host ("manifest -> " + $manifestPath)