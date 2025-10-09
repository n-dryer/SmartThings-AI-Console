<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

[![CI/CD Pipeline](https://github.com/n-dryer/SmartThings-AI-Console/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/n-dryer/SmartThings-AI-Console/actions/workflows/ci-cd.yml)
[![Lint](https://github.com/n-dryer/SmartThings-AI-Console/actions/workflows/lint.yml/badge.svg)](https://github.com/n-dryer/SmartThings-AI-Console/actions/workflows/lint.yml)
[![Type Check](https://github.com/n-dryer/SmartThings-AI-Console/actions/workflows/type-check.yml/badge.svg)](https://github.com/n-dryer/SmartThings-AI-Console/actions/workflows/type-check.yml)
[![Security Scan](https://github.com/n-dryer/SmartThings-AI-Console/actions/workflows/security.yml/badge.svg)](https://github.com/n-dryer/SmartThings-AI-Console/actions/workflows/security.yml)

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1U7HjIqZv8-Mx93UhIma-z8mywSupuOZo

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

### CI/CD

This project uses GitHub Actions for automated testing and quality checks:

- **CI/CD Pipeline** - Runs on every push and pull request to main
  - ESLint for code quality
  - Prettier for code formatting
  - TypeScript type checking
  - Build verification on Node.js 18.x and 20.x

- **Security Scanning** - Automated dependency vulnerability checks
  - NPM audit for known vulnerabilities
  - Weekly automated scans
  - Dependabot for automated dependency updates

All workflows can be found in `.github/workflows/`
