# Election Process Education - GCP Deployment Script for Windows
# This script deploys the application to Google Cloud Platform

Write-Host "🚀 Starting deployment to Google Cloud Platform..." -ForegroundColor Green

# Check if gcloud is installed
$gcloudExists = Get-Command gcloud -ErrorAction SilentlyContinue
if (-not $gcloudExists) {
    Write-Host "❌ gcloud CLI is not installed. Please install it first:" -ForegroundColor Red
    Write-Host "https://cloud.google.com/sdk/docs/install" -ForegroundColor Yellow
    exit 1
}

# Check if user is authenticated
Write-Host "🔐 Checking authentication..." -ForegroundColor Cyan
$account = gcloud auth list --filter=status:ACTIVE --format="value(account)" 2>$null
if (-not $account) {
    Write-Host "⚠️  Not authenticated. Running gcloud auth login..." -ForegroundColor Yellow
    gcloud auth login
}

# Set the project
$PROJECT_ID = "promptwars-493507"
Write-Host "📦 Setting project to: $PROJECT_ID" -ForegroundColor Cyan
gcloud config set project $PROJECT_ID

# Build the application
Write-Host "🔨 Building the application..." -ForegroundColor Cyan
npm install
npm run build

# Deploy to App Engine
Write-Host "🌐 Deploying to App Engine..." -ForegroundColor Cyan
gcloud app deploy

Write-Host "✅ Deployment complete!" -ForegroundColor Green
Write-Host "🌍 Your app is now live at: https://$PROJECT_ID.appspot.com" -ForegroundColor Green
