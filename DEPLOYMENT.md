# Deployment Guide

## AWS Amplify Deployment (Recommended)

Your Amplify app has been created:
- **App ID**: d32t0v8wliw6m5
- **Default Domain**: d32t0v8wliw6m5.amplifyapp.com

### Option 1: Deploy via GitHub (Recommended)

1. **Create GitHub Repository**
   ```bash
   # Go to https://github.com/new
   # Create a new repository named "e-commerce-frontend"
   ```

2. **Push Code to GitHub**
   ```bash
   cd /Users/ron-ronasistores/Projects/aws/Workshop/e-commerce-frontend
   git remote add origin https://github.com/YOUR_USERNAME/e-commerce-frontend.git
   git push -u origin main
   ```

3. **Connect to Amplify**
   ```bash
   # Go to AWS Amplify Console
   # https://ap-southeast-1.console.aws.amazon.com/amplify/home?region=ap-southeast-1#/d32t0v8wliw6m5
   
   # Click "Connect repository"
   # Select GitHub
   # Authorize AWS Amplify
   # Select your repository and main branch
   # Click "Save and deploy"
   ```

### Option 2: Deploy via Amplify CLI

1. **Install Amplify CLI**
   ```bash
   npm install -g @aws-amplify/cli
   ```

2. **Initialize Amplify**
   ```bash
   cd /Users/ron-ronasistores/Projects/aws/Workshop/e-commerce-frontend
   amplify init
   ```

3. **Add Hosting**
   ```bash
   amplify add hosting
   # Select "Hosting with Amplify Console"
   # Select "Manual deployment"
   ```

4. **Publish**
   ```bash
   amplify publish
   ```

### Option 3: Quick Deploy via Console

1. **Go to Amplify Console**
   ```
   https://ap-southeast-1.console.aws.amazon.com/amplify/home?region=ap-southeast-1#/d32t0v8wliw6m5
   ```

2. **Manual Deploy**
   - Click "Deploy without Git provider"
   - Drag and drop your project folder
   - Wait for build to complete

## Environment Variables

If you need to update the API endpoint, add environment variables in Amplify Console:

```
NEXT_PUBLIC_API_URL=https://your-api-endpoint.amazonaws.com/prod
```

## Build Settings

The `amplify.yml` file is already configured with optimal settings:
- Node.js build
- Next.js optimization
- Caching enabled

## Post-Deployment

After deployment, your app will be available at:
```
https://main.d32t0v8wliw6m5.amplifyapp.com
```

Or your custom domain if configured.

## Monitoring

View deployment status:
```bash
aws amplify list-apps --region ap-southeast-1
aws amplify get-branch --app-id d32t0v8wliw6m5 --branch-name main --region ap-southeast-1
```

## Troubleshooting

If build fails:
1. Check build logs in Amplify Console
2. Verify `amplify.yml` configuration
3. Ensure all dependencies are in `package.json`
4. Check Node.js version compatibility

## Custom Domain

To add a custom domain:
1. Go to Amplify Console
2. Click "Domain management"
3. Add your domain
4. Follow DNS configuration steps
