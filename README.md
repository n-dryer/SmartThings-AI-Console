<div align="center">
<img width="1200" height="475" alt="SmartThings AI Console Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# SmartThings AI Console

[![npm version](https://img.shields.io/npm/v/smartthings-ai-console.svg)](https://www.npmjs.com/package/smartthings-ai-console)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)

**Control your Samsung SmartThings devices with natural language using AI**

A modern web console that transforms natural language commands into SmartThings device actions, powered by Google's Gemini API.

[Features](#features) • [Installation](#installation) • [Usage](#usage) • [Configuration](#configuration) • [Architecture](#architecture) • [Contributing](#contributing)

</div>

# SmartThings AI Console

A web-based console to generate commands for controlling Samsung SmartThings devices using natural language, powered by the Gemini API.

```typescript
export const config = {
  gemini: {
    model: 'gemini-2.5-flash',           // Gemini model to use
    discoveryModel: 'gemini-2.5-flash',  // Model for device discovery
    maxRetries: 3,                        // Number of retry attempts
    timeoutMs: 30000,                     // Request timeout in milliseconds
  },
  capabilities: {
    preFilterDevices: true,               // Filter devices based on command context
    cacheSchemas: true,                   // Cache device capability schemas
  }
} as const;
```

## Prerequisites

- Node.js (v16 or higher)
- SmartThings Account with Personal Access Token (PAT)
- Google Gemini API Key

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/n-dryer/SmartThings-AI-Console.git
   cd SmartThings-AI-Console
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   - Copy `.env.example` to `.env.local`
   - Set your `GEMINI_API_KEY` in `.env.local`
   - SmartThings API keys are configured in the application settings (stored in browser localStorage)

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
SmartThings-AI-Console/
├── src/                      # Source code
│   ├── components/          # React components
│   │   ├── deviceControls/ # Device-specific control components
│   │   └── icons/          # Icon components
│   ├── config/             # Configuration files
│   ├── data/               # Mock data and tool definitions
│   ├── hooks/              # Custom React hooks
│   ├── services/           # API services and business logic
│   │   └── smartThings/   # SmartThings-specific services
│   ├── utils/              # Utility functions
│   ├── App.tsx             # Main application component
│   ├── index.tsx           # Application entry point
│   ├── types.ts            # TypeScript type definitions
│   ├── schemas.ts          # Validation schemas
│   └── constants.ts        # Application constants
├── index.html              # HTML entry point
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── package.json            # Project dependencies
└── README.md              # Project documentation
```

## Features

- Natural language control of SmartThings devices
- Real-time device status monitoring
- Device filtering and sorting
- Simulated mode for testing without actual devices
- Custom command discovery using AI
- Support for multiple device types (TVs, lights, speakers, thermostats, etc.)

## Configuration

The application uses a configuration file at `src/config/config.ts` to control:
- Gemini model selection
- Retry logic
- Capability filtering
- Schema caching

## Security Note

API keys are stored in browser localStorage. This is not secure for production environments. Do not use this application on shared or untrusted computers.
