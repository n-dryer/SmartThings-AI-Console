# Repository Setup Guide

This guide provides instructions for configuring GitHub repository settings to improve discoverability and community engagement for the SmartThings AI Console project.

## Adding Repository Topics

Repository topics help users discover your project when exploring GitHub. To add topics:

1. Navigate to the main page of your repository on GitHub
2. Click the ⚙️ (gear) icon next to "About" in the right sidebar
3. Add the following recommended topics in the "Topics" field:
   - `smartthings`
   - `ai`
   - `gemini`
   - `typescript`
   - `home-automation`
   - `iot`
   - `smart-home`
   - `google-ai`
   - `device-control`
   - `react`

4. Click "Save changes"

## Enabling GitHub Discussions

GitHub Discussions provides a space for community support, questions, and conversations.

### To enable Discussions:

1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to the "Features" section
4. Check the box next to "Discussions"
5. Click "Set up discussions"
6. GitHub will create a welcome discussion post automatically

### Recommended Discussion Categories

Once enabled, consider organizing discussions with these categories:
- **General** - General discussions about the project
- **Q&A** - Questions and answers about using the console
- **Ideas** - Feature requests and suggestions
- **Show and Tell** - Share your SmartThings automations and setups
- **Announcements** - Project updates and news

## Setting Up GitHub Pages

GitHub Pages can host documentation, making it easier for users to learn about your project.

### Option 1: Using the docs/ folder

1. Create a `docs/` directory in your repository root
2. Add your documentation files (Markdown or HTML)
3. Create an `index.md` or `index.html` as the home page
4. Go to repository Settings > Pages
5. Under "Source", select "Deploy from a branch"
6. Select the `main` branch and `/docs` folder
7. Click "Save"

### Option 2: Using a documentation framework

Consider using documentation frameworks like:
- **VitePress** - Vue-powered static site generator
- **Docusaurus** - React-based documentation framework
- **MkDocs** - Python-based documentation generator
- **GitHub Wiki** - Built-in wiki feature

### Basic GitHub Pages Setup

If you want a simple documentation site:

1. Create a `docs/` folder
2. Add an `index.md` with project overview
3. Add additional pages for:
   - Installation guide
   - Configuration guide
   - API documentation
   - Troubleshooting
   - FAQ

## Additional Repository Settings

### Description and Website

1. Click the ⚙️ (gear) icon next to "About"
2. Add a concise description: "AI-powered console for controlling SmartThings devices using natural language with Google Gemini"
3. Add your website URL (if applicable)
4. Check "Releases" and "Packages" if you plan to use them

### Social Preview Image

Upload a custom social preview image (1280x640px) to make your repository stand out when shared:

1. Go to Settings
2. Scroll to "Social preview"
3. Upload a custom image that represents your project

### Branch Protection (Optional but Recommended)

Protect your main branch:

1. Go to Settings > Branches
2. Add a branch protection rule for `main`
3. Enable options like:
   - Require pull request reviews before merging
   - Require status checks to pass before merging
   - Require conversation resolution before merging

## Benefits

These configurations will:
- ✅ Increase project discoverability through topics
- ✅ Provide a structured way for community members to ask questions
- ✅ Improve documentation accessibility
- ✅ Make the project more professional and welcoming
- ✅ Encourage community contributions

## Next Steps

After completing this setup:
1. Announce the new Discussions feature in your README
2. Pin important discussions (FAQs, guidelines)
3. Create initial documentation pages
4. Add links to documentation in your README
5. Consider creating issue templates and pull request templates
