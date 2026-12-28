docker info > $null 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Local Docker Engine is OFF. Please start Docker Desktop to update your local containers. (Cloud push / GitHub Actions is NOT affected.)" -ForegroundColor Yellow
    exit 0
}

docker compose pull
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}

docker compose up -d --no-build
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}

Write-Host "Local containers updated from Docker Hub images." -ForegroundColor Green
