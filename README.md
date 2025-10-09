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

---

## 🌟 Overview

SmartThings AI Console is an intelligent web application that bridges the gap between natural language and SmartThings device control. Simply type what you want to do (e.g., "Turn on the living room lights" or "Set the TV volume to 50"), and the AI will interpret your intent and execute the appropriate commands on your SmartThings devices.

### Use Cases

- **Voice-to-Text Control**: Use speech-to-text and control devices with natural commands
- **Smart Home Automation**: Quickly test and debug SmartThings automation scenarios
- **Multi-Device Control**: Control multiple devices with a single command (e.g., "Turn off all lights")
- **Device Discovery**: Explore your SmartThings ecosystem with AI-powered device queries
- **Learning Tool**: Understand SmartThings capabilities and command structures

---

## ✨ Features

### Core Functionality
- 🤖 **Natural Language Processing**: Convert plain English to SmartThings commands using Gemini AI
- 🏠 **Multi-Device Support**: Control TVs, lights, speakers, thermostats, and other SmartThings devices
- 🎯 **Smart Device Filtering**: Automatic device filtering based on command context
- 📱 **Responsive UI**: Modern, mobile-friendly interface with dark theme
- 🔄 **Real-Time Updates**: Live device status and command execution feedback

### Device Management
- 📋 **Device List**: Browse all your SmartThings devices with filtering and sorting
- 🔍 **Device Details**: View detailed information and capabilities for each device
- 👁️ **Hide/Show Devices**: Manage device visibility in the console
- 🔄 **Device Discovery**: Automatic device capability discovery

### AI Features
- 🧠 **Intelligent Command Mapping**: AI analyzes device capabilities and maps commands appropriately
- 🔁 **Retry Logic**: Automatic retry with exponential backoff for transient failures
- 🎨 **Context-Aware**: Understands room names, device types, and complex multi-step commands
- 📊 **Command History**: Track all executed commands in the console

### Developer Features
- 🛠️ **Simulation Mode**: Test without real devices for development
- 🔐 **Secure API Key Storage**: Browser-based local storage for API keys
- ⚙️ **Configurable Models**: Easy configuration of Gemini models and parameters
- 🧪 **Command Preview**: See generated JSON commands before execution

---

## 📋 Prerequisites

Before you begin, ensure you have the following:

### Required
- **Node.js**: Version 18.0.0 or higher ([Download](https://nodejs.org/))
- **npm** or **yarn**: Package manager (included with Node.js)
- **SmartThings Account**: Active Samsung SmartThings account ([Sign up](https://account.smartthings.com/))
- **SmartThings Devices**: At least one device registered in your SmartThings account
- **Google AI Studio Account**: For Gemini API access ([Get started](https://ai.google.dev/))

### API Keys
1. **SmartThings Personal Access Token (PAT)**
2. **Gemini API Key**

---

## 🚀 Installation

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

### 3. Configure Environment (Optional)

The app uses browser-based API key storage, but you can optionally set environment variables:

Create a `.env.local` file in the root directory:
```bash
# Optional: Set Gemini API key via environment variable
GEMINI_API_KEY=your_gemini_api_key_here
```

**Note**: Environment variables are optional. The recommended method is to configure API keys through the Settings page in the application.

---

## 🔑 API Key Setup

### SmartThings Personal Access Token

1. Go to [SmartThings Personal Access Tokens](https://account.smartthings.com/tokens)
2. Click **"Generate New Token"**
3. Set the following permissions:
   - **Devices**: `r:devices:*`, `x:devices:*`
   - **Locations**: `r:locations:*`
   - **Rooms**: `r:rooms:*`
4. Copy the generated token (you won't see it again!)
5. Paste it into the **Settings** page in the application

### Gemini API Key

1. Visit [Google AI Studio](https://ai.google.dev/aistudio)
2. Click **"Get API Key"**
3. Create a new API key or use an existing one
4. Copy the API key
5. Paste it into the **Settings** page in the application

### Configuring Keys in the Application

1. Start the application (see [Usage](#usage))
2. Click the **Settings** icon in the header
3. Enter your **SmartThings API Key** and click **"Validate"**
4. Enter your **Gemini API Key** and click **"Validate"**
5. Click **"Save All Keys"**
6. The application will reload and connect to your devices

---

## 💻 Usage

### Starting the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The production build will be created in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Basic Usage Examples

Once the application is running:

1. **Turn on a device**:
   ```
   Turn on the living room light
   ```

2. **Adjust device settings**:
   ```
   Set the bedroom TV volume to 30
   ```

3. **Control multiple devices**:
   ```
   Turn off all the lights
   ```

4. **Query device status**:
   ```
   What's the current temperature on the thermostat?
   ```

5. **Complex commands**:
   ```
   Turn on the TV, set volume to 15, and switch to HDMI 2
   ```

### Using Simulation Mode

If you haven't configured API keys or want to test the UI without real devices:

1. Launch the app without configuring API keys
2. The app will run in **Simulation Mode** with mock devices
3. You can interact with the UI and see how commands are generated
4. No real devices will be controlled

---

## ⚙️ Configuration

### config.ts

The main configuration file is located at `config.ts`:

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

### Configuration Options

#### Gemini Settings
- **`model`**: The Gemini model used for command generation. Options:
  - `gemini-2.5-flash` (default): Fast, efficient model
  - `gemini-2.5-pro`: More powerful model for complex commands
  
- **`discoveryModel`**: Model used for device capability discovery
  
- **`maxRetries`**: Number of retry attempts for failed API calls (default: 3)
  
- **`timeoutMs`**: API request timeout in milliseconds (default: 30000)

#### Capability Settings
- **`preFilterDevices`**: When `true`, reduces devices sent to AI based on command context (improves performance)
  
- **`cacheSchemas`**: When `true`, caches device capability schemas to reduce API calls

### Customizing the Configuration

1. Open `config.ts` in your editor
2. Modify the values as needed
3. Save and restart the development server

**Example**: Using a more powerful model:
```typescript
export const config = {
  gemini: {
    model: 'gemini-2.5-pro',
    discoveryModel: 'gemini-2.5-pro',
    maxRetries: 5,
    timeoutMs: 45000,
  },
  capabilities: {
    preFilterDevices: true,
    cacheSchemas: true,
  }
} as const;
```

---

## 🏗️ Architecture

### Technology Stack

- **Frontend Framework**: React 19.2 with TypeScript
- **Build Tool**: Vite 6.x
- **AI/ML**: Google Gemini API (@google/genai)
- **Smart Home**: SmartThings REST API
- **Styling**: TailwindCSS
- **Validation**: Zod schemas

### Project Structure

```
SmartThings-AI-Console/
├── components/          # React components
│   ├── Header.tsx
│   ├── DeviceList.tsx
│   ├── Console.tsx
│   ├── CommandInput.tsx
│   ├── SettingsPage.tsx
│   ├── DeviceDetailView.tsx
│   └── icons/          # Icon components
├── services/           # Business logic and API services
│   ├── geminiService.ts       # Gemini AI integration
│   ├── commandExecutor.ts     # Command execution logic
│   ├── apiKeyService.ts       # API key management
│   ├── promptService.ts       # AI prompt engineering
│   └── smartThings/           # SmartThings API integration
│       ├── api.ts
│       ├── deviceService.ts
│       └── validationService.ts
├── hooks/              # Custom React hooks
│   ├── useDeviceManager.ts
│   └── useCommandProcessor.ts
├── data/               # Static data and tool definitions
│   ├── smartthingsTools.ts    # Function declarations for AI
│   └── mockDevices.ts         # Mock data for simulation mode
├── utils/              # Utility functions
│   └── retry.ts               # Retry logic with exponential backoff
├── types.ts            # TypeScript type definitions
├── schemas.ts          # Zod validation schemas
├── config.ts           # Application configuration
└── App.tsx            # Main application component
```

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         User Interface                       │
│  (React Components + TailwindCSS)                           │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ├──> Device List & Management
                     ├──> Chat Console
                     └──> Settings & Configuration
                     │
┌────────────────────▼────────────────────────────────────────┐
│                    Business Logic Layer                      │
│  (Services & Hooks)                                         │
├─────────────────────────────────────────────────────────────┤
│  Command Processor  │  Device Manager  │  API Key Manager   │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        │                         │
┌───────▼─────────┐      ┌────────▼──────────┐
│  Gemini API     │      │  SmartThings API  │
│  (AI Commands)  │      │  (Device Control) │
└─────────────────┘      └───────────────────┘
```

### Data Flow

1. **User Input** → User types a natural language command
2. **AI Processing** → Gemini API interprets the command
3. **Device Mapping** → AI maps command to specific devices and capabilities
4. **Command Generation** → JSON command structure is created
5. **Validation** → Command is validated against device schema
6. **Execution** → SmartThings API executes the command
7. **Feedback** → Result is displayed in the console

### Key Components

#### geminiService.ts
- Integrates with Google Gemini API
- Handles function calling for tool-based command generation
- Implements retry logic and error handling
- Manages device filtering and context optimization

#### commandExecutor.ts
- Executes SmartThings commands
- Handles device queries and status requests
- Implements tool-based command routing
- Provides feedback and error messages

#### SmartThings Integration
- **api.ts**: Low-level API client
- **deviceService.ts**: Device management operations
- **validationService.ts**: API key and command validation

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/SmartThings-AI-Console.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, documented code
   - Follow existing code style and conventions
   - Test your changes thoroughly

4. **Commit your changes**
   ```bash
   git commit -m "Add feature: your feature description"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request**
   - Describe your changes in detail
   - Link any related issues
   - Wait for review

### Development Guidelines

- **Code Style**: Follow TypeScript and React best practices
- **Type Safety**: Maintain strict TypeScript typing
- **Component Structure**: Keep components focused and reusable
- **Error Handling**: Use Result types and proper error boundaries
- **Testing**: Test in both simulation and real device modes

### Areas for Contribution

- 🐛 **Bug Fixes**: Report and fix bugs
- ✨ **New Features**: Add support for more device types
- 📝 **Documentation**: Improve docs and add examples
- 🎨 **UI/UX**: Enhance the user interface
- 🧪 **Testing**: Add test coverage
- 🌍 **Localization**: Add language support

### Reporting Issues

When reporting issues, please include:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Browser and Node.js version

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2024 SmartThings AI Console Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🔒 Security

### API Key Storage

⚠️ **Important Security Notice**: API keys are stored in your browser's local storage. This is **not secure** for production environments.

**Best Practices**:
- Do not use this application on shared or untrusted computers
- Clear your API keys when done (Settings → Clear All Keys)
- Never commit API keys to version control
- Use environment variables for deployment environments

### Reporting Security Issues

If you discover a security vulnerability, please email the maintainers directly rather than opening a public issue.

---

## 🙏 Acknowledgments

- **Samsung SmartThings**: For the comprehensive smart home platform and API
- **Google Gemini**: For powerful AI capabilities
- **React Community**: For the excellent framework and tools
- **Vite**: For lightning-fast build tooling

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/n-dryer/SmartThings-AI-Console/issues)
- **Discussions**: [GitHub Discussions](https://github.com/n-dryer/SmartThings-AI-Console/discussions)
- **AI Studio**: [View in Google AI Studio](https://ai.studio/apps/drive/1U7HjIqZv8-Mx93UhIma-z8mywSupuOZo)

---

## 🗺️ Roadmap

- [ ] Add support for routines and scenes
- [ ] Implement voice input support
- [ ] Add device grouping and rooms
- [ ] Create custom command macros
- [ ] Add scheduling and automation
- [ ] Support for more device types
- [ ] Enhanced error messages and debugging
- [ ] Mobile app version

---

<div align="center">

**Made with ❤️ by the SmartThings AI Console team**

[⬆ Back to Top](#smartthings-ai-console)

</div>
