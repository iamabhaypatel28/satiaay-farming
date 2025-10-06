# Deployment Guide - SatiaayFarming.kesug.com

## InfinityFree Hosting Details
- **Username**: if0_40105687
- **Password**: myjzCwWxgg2R
- **Website**: SatiaayFarming.kesug.com
- **FTP Server**: ftpupload.net or ftp.kesug.com
- **Home Directory**: /htdocs/

## Automatic Deployment Setup

### Step 1: GitHub Repository Setup

1. Create a new repository on GitHub
2. Initialize git in your project:
```bash
cd "/home/abhay/Work p/P work/farming/frontend"
git init
git add .
git commit -m "Initial commit - Satiaay Farming Website"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Add GitHub Secrets

Go to your GitHub repository → Settings → Secrets and variables → Actions → New repository secret

Add these secrets:
- **FTP_USERNAME**: `if0_40105687`
- **FTP_PASSWORD**: `myjzCwWxgg2R`

### Step 3: How It Works

The GitHub Actions workflow (`.github/workflows/deploy.yml`) will:
1. Automatically trigger when you push to `main` branch
2. Install dependencies
3. Build Next.js project
4. Export static HTML/CSS/JS files
5. Upload to InfinityFree via FTP

### Step 4: Push to Deploy

Jab bhi aap code change karoge aur push karoge:
```bash
git add .
git commit -m "Your changes description"
git push
```

Website automatically build hoke live ho jayegi!

## Manual Build & Deploy (If needed)

```bash
# Build the project
npm run build

# The files will be in /out directory
# Upload /out folder contents to /htdocs/ on InfinityFree
```

## InfinityFree FTP Settings

If you want to upload manually via FTP client (FileZilla):
- **Host**: ftpupload.net
- **Username**: if0_40105687
- **Password**: myjzCwWxgg2R
- **Port**: 21
- **Upload to**: /htdocs/

## Important Notes

1. InfinityFree only supports static files (HTML/CSS/JS)
2. Next.js API routes won't work - use static export only
3. Images should be optimized before deployment
4. First deployment may take 5-10 minutes to propagate

## Troubleshooting

- If GitHub Actions fails, check the Actions tab in your repository
- Make sure FTP credentials are correct in GitHub Secrets
- Check InfinityFree dashboard for any hosting issues
- Clear browser cache after deployment

## Support

For any issues:
- Check GitHub Actions logs
- Contact InfinityFree support if hosting issues
- Review Next.js static export documentation
