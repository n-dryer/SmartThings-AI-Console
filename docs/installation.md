# Installation Guide

This guide walks you through setting up the SmartThings AI Console on your local machine.

## Prerequisites

Before you begin, ensure you have the following:

### Required Software

- **Node.js** (v16.x or higher recommended)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`

- **npm** (comes with Node.js) or **yarn**
  - Verify installation: `npm --version`

### Required Accounts & API Keys

1. **SmartThings Account**
   - Create an account at [SmartThings](https://account.smartthings.com/)
   - Register at least one SmartThings device

2. **SmartThings Personal Access Token (PAT)**
   - Visit [SmartThings Personal Access Tokens](https://account.smartthings.com/tokens)
   - Click "Generate new token"
   - Give it a name (e.g., "AI Console")
   - Select the following scopes:
     - `devices` (read, execute)
     - `locations` (read)
   - Copy and save the token securely (you won't see it again!)

3. **Google Gemini API Key**
   - Visit [Google AI Studio](https://ai.google.dev/aistudio)
   - Sign in with your Google account
   - Click "Get API Key"
   - Create a new API key
   - Copy and save the key securely

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/n-dryer/SmartThings-AI-Console.git
cd SmartThings-AI-Console
```

### 2. Install Dependencies

Using npm:
```bash
npm install
```

Using yarn:
```bash
yarn install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
touch .env.local
```

Add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

**Note**: The SmartThings API key will be configured through the application's Settings page.

### 4. Start the Development Server

Using npm:
```bash
npm run dev
```

Using yarn:
```bash
yarn dev
```

The application will start on `http://localhost:5173` (or another port if 5173 is in use).

### 5. Configure SmartThings API Key

1. Open the application in your browser
2. Navigate to the Settings page (gear icon in the sidebar)
3. Enter your SmartThings Personal Access Token
4. Click "Validate" to verify the connection
5. Once validated, click "Save"

### 6. Verify Installation

After configuration, you should see:
- Your SmartThings devices listed in the Devices page
- The ability to send natural language commands in the Console

## Troubleshooting Installation

### Node.js Version Issues

If you encounter errors related to Node.js version:

```bash
node --version
```

Ensure you're using Node.js v16 or higher. Consider using [nvm](https://github.com/nvm-sh/nvm) to manage Node.js versions.

### Dependency Installation Errors

If `npm install` fails:

1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```

2. Delete `node_modules` and `package-lock.json`:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port. You can also specify a different port:

```bash
npm run dev -- --port 3000
```

### API Key Issues

**Gemini API Key Not Working:**
- Verify the key is correct in `.env.local`
- Ensure there are no spaces or quotes around the key
- Check that the API key has not been revoked
- Restart the development server after changing `.env.local`

**SmartThings API Key Not Working:**
- Verify you selected the correct scopes when creating the token
- Ensure the token hasn't expired
- Check that you're using a Personal Access Token, not an OAuth token

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` directory. You can preview the production build:

```bash
npm run preview
```

## Next Steps

- Read the [Configuration Guide](configuration.md) for advanced settings
- Learn how to use the console in the [Usage Guide](usage.md)
- Explore custom commands and device controls

## Need Help?

If you're still having issues:
- Check the [Troubleshooting Guide](troubleshooting.md)
- Search [GitHub Issues](https://github.com/n-dryer/SmartThings-AI-Console/issues)
- Ask in [GitHub Discussions](https://github.com/n-dryer/SmartThings-AI-Console/discussions)
