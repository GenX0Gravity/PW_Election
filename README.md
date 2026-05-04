# 🗳️ Election Process Education

An interactive web application that helps users understand the election process, timelines, and steps in an easy-to-follow way.

## Features

- **Home Page**: Overview of the election process with key statistics
- **Interactive Timeline**: Step-by-step journey from voter registration to inauguration
- **Voting Steps Guide**: Detailed checklist for the voting process
- **Quiz**: Test your knowledge with 10 interactive questions
- **Resources**: Curated list of trusted sources for further learning

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Deployment**: Google Cloud Platform (App Engine)

## Prerequisites

- Node.js 20 or higher
- npm or yarn
- Google Cloud account (for deployment)
- gcloud CLI (for deployment)

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment to Google Cloud Platform

### Option 1: Using App Engine (Recommended)

1. **Set up your GCP project:**
   ```bash
   gcloud config set project YOUR_PROJECT_ID
   ```

2. **Initialize App Engine (if not already done):**
   ```bash
   gcloud app create
   ```

3. **Deploy:**
   ```bash
   gcloud app deploy
   ```

Your app will be live at: `https://YOUR_PROJECT_ID.appspot.com`

### Option 2: Using Cloud Build

1. **Submit build:**
   ```bash
   gcloud builds submit --config cloudbuild.yaml
   ```

### Option 3: Using Deployment Scripts

**Windows:**
```powershell
.\deploy.ps1
```

**Linux/Mac:**
```bash
chmod +x deploy.sh
./deploy.sh
```

**Note:** Update the `PROJECT_ID` variable in the script with your actual project ID.

## Project Structure

```
election-process-education/
├── src/
│   ├── components/
│   │   ├── Home.jsx          # Landing page
│   │   ├── Timeline.jsx      # Interactive timeline
│   │   ├── Steps.jsx         # Step-by-step guide
│   │   ├── Quiz.jsx          # Interactive quiz
│   │   └── Resources.jsx     # Resources page
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── app.yaml                  # App Engine configuration
├── Dockerfile                # Docker configuration
├── cloudbuild.yaml           # Cloud Build configuration
├── deploy.sh                 # Linux/Mac deployment script
├── deploy.ps1                # Windows deployment script
└── package.json              # Dependencies
```

## GCP Configuration

### App Engine (app.yaml)
- Runtime: Node.js 20
- Automatic scaling: 1-10 instances
- Serves static files from `dist` directory

### Docker (Dockerfile)
- Multi-stage build for optimization
- Uses Alpine Linux for smaller image size
- Serves static files with `serve` package

## Environment Variables

The application runs without requiring environment variables. For production:

- `NODE_ENV=production` is set automatically

## Cost Estimates (GCP)

- **App Engine**: Free tier covers basic usage
- **Cloud Storage**: Not used (static files served from App Engine)
- **Cloud Build**: 120 minutes/day free tier

Estimated monthly cost for low traffic: $0-10

## Troubleshooting

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Deployment Errors
```bash
# Check gcloud authentication
gcloud auth list

# Verify project configuration
gcloud config list

# View deployment logs
gcloud app logs tail
```

### Port Already in Use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Kill process on port 3000 (Linux/Mac)
lsof -ti:3000 | xargs kill
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available for educational purposes.

## Support

For issues related to:
- **Application bugs**: Open an issue in the repository
- **GCP deployment**: Consult [GCP documentation](https://cloud.google.com/appengine/docs)
- **Election information**: Visit official government sources listed in the Resources section

## Disclaimer

This educational tool provides general information about the election process. It should not be considered legal advice. Election laws and procedures vary by state and can change. For specific questions about voting in your area, contact your local election officials.
