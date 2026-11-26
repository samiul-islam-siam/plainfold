# Downloads the stock Plainfold photos into public\images.
# Photos you added yourself are not listed here, so running this never overwrites them.
# All photos are free to use: Unsplash License (https://unsplash.com/license)
# and Pexels License (https://www.pexels.com/license/).
# Usage (in the VS Code terminal):
#   powershell -ExecutionPolicy Bypass -File .\download-images.ps1

$dest = Join-Path $PSScriptRoot "public\images"
New-Item -ItemType Directory -Force -Path (Join-Path $dest "products") | Out-Null

$unsplash = "https://images.unsplash.com/{0}?w=1600&q=80&fm=jpg"
$pexels = "https://images.pexels.com/photos/{0}/pexels-photo-{0}.jpeg?auto=compress&cs=tinysrgb&w=1600"

# File = download URL (photo page in the comment)
$images = [ordered]@{
  "plainfold-hero.jpg"      = $unsplash -f "photo-1778671394516-8270eac13c42" # unsplash.com/photos/8ACmRoleM24
  "plainfold-shirts.jpg"    = $unsplash -f "photo-1713881676551-b16f22ce4719" # unsplash.com/photos/lziP7ZPtghg
  "plainfold-workshop.jpg"  = $unsplash -f "photo-1606501126768-b78d4569d3f9" # unsplash.com/photos/TAZUc51iPUM
  "products\pocket-tee.jpg" = $pexels -f "10204122"                           # pexels.com/photo/10204122
  "products\henley-tee.jpg" = $unsplash -f "photo-1794978316068-db5ddf107e73" # unsplash.com/photos/gqm8FQ3AYK0
}

foreach ($name in $images.Keys) {
  $path = Join-Path $dest $name
  if (Test-Path $path) {
    Write-Host "Skipped $name (already there)"
    continue
  }
  $url = $images[$name]
  try {
    Invoke-WebRequest -Uri $url -OutFile $path -UseBasicParsing -UserAgent "Mozilla/5.0"
    Write-Host "Saved $name" -ForegroundColor Green
  } catch {
    Write-Host "Could not download $name from $url" -ForegroundColor Yellow
  }
}
Write-Host "Done. Photos are in public\images."
