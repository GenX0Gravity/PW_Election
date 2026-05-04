#!/bin/bash

# Election Process Education - GCP Deployment Script
# This script deploys the application to Google Cloud Platform

set -e

echo "🚀 Starting deployment to Google Cloud Platform..."

# Check if gcloud is installed
if ! command -v gcloud &> /dev/null; then
    echo "❌ gcloud CLI is not installed. Please install it first:"
    echo "https://cloud.google.com/sdk/docs/install"
    exit 1
fi

# Check if user is authenticated
echo "🔐 Checking authentication..."
if ! gcloud auth list --filter=status:ACTIVE --format="value(account)" &> /dev/null; then
    echo "⚠️  Not authenticated. Running gcloud auth login..."
    gcloud auth login
fi

# Set the project
PROJECT_ID="promptwars-493507"
echo "📦 Setting project to: $PROJECT_ID"
gcloud config set project $PROJECT_ID

# Build the application
echo "🔨 Building the application..."
npm install
npm run build

# Deploy to App Engine
echo "🌐 Deploying to App Engine..."
gcloud app deploy

# Optional: Deploy using Cloud Build
# echo "🔧 Deploying using Cloud Build..."
# gcloud builds submit --config cloudbuild.yaml

echo "✅ Deployment complete!"
echo "🌍 Your app is now live at: https://$PROJECT_ID.appspot.com"
