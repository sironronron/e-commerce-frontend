#!/bin/bash

echo "🚀 E-Commerce Frontend Deployment Script"
echo "=========================================="
echo ""

# Check if GitHub CLI is installed
if command -v gh &> /dev/null; then
    echo "✅ GitHub CLI found"
    echo ""
    echo "Creating GitHub repository..."
    
    # Create GitHub repo
    gh repo create e-commerce-frontend --public --source=. --remote=origin --push
    
    echo ""
    echo "✅ Repository created and code pushed!"
    echo ""
    echo "📋 Next Steps:"
    echo "1. Go to AWS Amplify Console:"
    echo "   https://ap-southeast-1.console.aws.amazon.com/amplify/home?region=ap-southeast-1#/d32t0v8wliw6m5"
    echo ""
    echo "2. Click 'Connect repository'"
    echo "3. Select 'GitHub'"
    echo "4. Authorize AWS Amplify"
    echo "5. Select your repository: e-commerce-frontend"
    echo "6. Select branch: main"
    echo "7. Click 'Save and deploy'"
    echo ""
    echo "Your app will be live at: https://main.d32t0v8wliw6m5.amplifyapp.com"
    
else
    echo "⚠️  GitHub CLI not found"
    echo ""
    echo "📋 Manual Deployment Steps:"
    echo ""
    echo "1. Create a GitHub repository:"
    echo "   Go to: https://github.com/new"
    echo "   Name: e-commerce-frontend"
    echo "   Click 'Create repository'"
    echo ""
    echo "2. Push your code:"
    echo "   git remote add origin https://github.com/YOUR_USERNAME/e-commerce-frontend.git"
    echo "   git push -u origin main"
    echo ""
    echo "3. Connect to AWS Amplify:"
    echo "   Go to: https://ap-southeast-1.console.aws.amazon.com/amplify/home?region=ap-southeast-1#/d32t0v8wliw6m5"
    echo "   Click 'Connect repository'"
    echo "   Select GitHub and authorize"
    echo "   Select your repository and main branch"
    echo "   Click 'Save and deploy'"
    echo ""
    echo "Your app will be live at: https://main.d32t0v8wliw6m5.amplifyapp.com"
fi
