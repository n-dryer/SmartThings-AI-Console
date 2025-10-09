<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# SmartThings AI Console

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.2-blue)](https://react.dev/)

**Control your SmartThings devices with natural language using Google Gemini AI**

[View in AI Studio](https://ai.studio/apps/drive/1U7HjIqZv8-Mx93UhIma-z8mywSupuOZo)

</div>

---

## 📖 Overview

SmartThings AI Console is an intelligent web application that bridges natural language commands with SmartThings device control. Using Google's Gemini AI, it interprets your requests and automatically generates the appropriate SmartThings API commands to control your smart home devices.

### Use Cases

- **Conversational Control**: Control devices using natural language like "Turn on the living room lights" or "Set the TV to movie mode"
- **Multi-Device Commands**: Execute complex scenarios affecting multiple devices simultaneously
- **Device Discovery**: Explore device capabilities and create custom control buttons
- **Smart Home Automation**: Quickly test and validate SmartThings commands before integrating them into automations

---

## ✨ Features

- **🤖 AI-Powered Command Generation**: Natural language processing using Google Gemini to translate requests into SmartThings API commands
- **🏠 Real-Time Device Management**: View and control all your SmartThings devices in one interface
- **🔍 Device Discovery**: Explore device capabilities and generate custom commands interactively
- **💾 Custom Control Buttons**: Save frequently used commands as reusable buttons
- **🎨 Modern UI**: Clean, responsive interface with dark theme optimized for readability
- **🔒 Local Storage**: API keys stored securely in browser local storage (for development use)
- **🧪 Simulation Mode**: Test the interface without connecting to real devices
- **📱 Device Categorization**: Organize devices by type (TV, lights, speakers, thermostats, etc.)
- **👁️ Device Visibility Control**: Hide/show devices to reduce clutter
- **🔄 Automatic Validation**: Real-time validation of API keys and device connectivity

---

## 📋 Prerequisites

Before you begin, ensure you have the following:

- **Node.js** (version 18.0.0 or higher)
- **npm** (version 8.0.0 or higher) or **yarn**
- **SmartThings Account** with devices set up
- **SmartThings Personal Access Token** (PAT)
- **Google Gemini API Key**

---

## 🚀 Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/n-dryer/SmartThings-AI-Console.git
cd SmartThings-AI-Console
```

### Step 2: Install Dependencies

```bash
npm install
```

Or using yarn:

```bash
yarn install
```

### Step 3: Obtain API Keys

#### SmartThings Personal Access Token (PAT)

1. Go to [SmartThings Personal Access Tokens](https://account.smartthings.com/tokens)
2. Log in with your SmartThings account
3. Click **"Generate new token"**
4. Provide a name for the token (e.g., "AI Console")
5. Select the following scopes:
   - `r:devices:*` (Read devices)
   - `x:devices:*` (Execute commands on devices)
   - `r:locations:*` (Read locations)
6. Click **"Generate token"**
7. **Important**: Copy the token immediately - you won't be able to see it again!

#### Google Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the generated API key

### Step 4: Configure the Application

The application uses **browser local storage** to store API keys. You'll configure these through the application's Settings page after launching it.

**Optional**: Modify `config.ts` to customize AI behavior:

```typescript
export const config = {
  gemini: {
    model: 'gemini-2.5-flash',          // AI model to use
    discoveryModel: 'gemini-2.5-flash', // Model for command discovery
    maxRetries: 3,                       // Retry attempts on failure
    timeoutMs: 30000,                    // Request timeout
  },
  capabilities: {
    preFilterDevices: true,              // Filter devices by command context
    cacheSchemas: true,                  // Cache device capability schemas
  }
}
```

### Step 5: Run the Application

Start the development server:

```bash
npm run dev
```

The application will start at `http://localhost:3000`.

### Step 6: Configure API Keys in the UI

1. Open the application in your browser
2. You'll see a **"SIMULATION MODE"** banner - this is normal on first launch
3. Click the **Settings** icon in the header
4. Enter your **SmartThings PAT** and click **"Validate & Save"**
5. Enter your **Gemini API Key** and click **"Validate & Save"**
6. Once both keys are validated, the app will reload and connect to your devices

---

## 💡 Usage

### Basic Commands

Once configured, try these natural language commands:

- **"Turn on the living room lights"**
- **"Set bedroom light to 50%"**
- **"Turn off all lights"**
- **"Increase the thermostat by 2 degrees"**
- **"Play music on the kitchen speaker"**

### Device Management

1. **View Devices**: The left sidebar lists all your SmartThings devices
2. **Filter Devices**: Use the category filter to show only specific device types
3. **Sort Devices**: Sort by name, status, or type
4. **Hide Devices**: Right-click devices to hide them from the main view

### Creating Custom Control Buttons

1. Select a device from the sidebar
2. Click on the device to open the detail view
3. Click **"Discover New Command"**
4. Enter a natural language description of what you want the button to do
5. The AI will generate the command - review and test it
6. If successful, save it with a custom label for quick access

### Command Console

The main console shows:
- **Your natural language inputs** (in blue)
- **AI responses and confirmations** (in white)
- **Generated tool calls** (with syntax-highlighted JSON)

---

## 🏗️ Architecture Overview

### Technology Stack

- **Frontend**: React 19 with TypeScript
- **Styling**: TailwindCSS
- **Build Tool**: Vite
- **AI**: Google Gemini API via `@google/genai`
- **Validation**: Zod schemas
- **External APIs**: SmartThings REST API

### Project Structure

```
SmartThings-AI-Console/
├── components/           # React components
│   ├── Header.tsx       # Navigation header
│   ├── DeviceList.tsx   # Device sidebar
│   ├── Console.tsx      # Command console
│   ├── CommandInput.tsx # User input field
│   ├── SettingsPage.tsx # API key configuration
│   └── DeviceDetailView.tsx # Device control panel
├── services/            # Business logic
│   ├── geminiService.ts      # AI integration
│   ├── smartThings/          # SmartThings API
│   ├── promptService.ts      # AI prompt engineering
│   └── apiKeyService.ts      # Key management
├── hooks/               # Custom React hooks
├── utils/               # Helper functions
├── types.ts             # TypeScript definitions
├── schemas.ts           # Zod validation schemas
├── config.ts            # Application configuration
└── App.tsx             # Main application component
```

### Key Components

1. **Command Processor** (`useCommandProcessor` hook): Handles natural language input, calls Gemini API, and executes SmartThings commands
2. **Device Manager** (`useDeviceManager` hook): Manages device state, filtering, and sorting
3. **Gemini Service**: Translates natural language to structured commands using AI
4. **SmartThings Service**: Communicates with SmartThings API to control devices

### Data Flow

```
User Input → Gemini AI → Tool Calls → SmartThings API → Device Actions
```

1. User enters natural language command
2. Gemini AI processes the command with device context
3. AI generates structured tool calls with device IDs and commands
4. Application executes commands via SmartThings API
5. Results are displayed in the console

---

## 🔧 Configuration

### Environment Variables

While the app uses browser local storage for API keys, you can optionally set `GEMINI_API_KEY` in `.env.local` for development:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Config.ts Settings

Customize AI behavior in `config.ts`:

| Setting | Description | Default |
|---------|-------------|---------|
| `gemini.model` | Primary AI model | `gemini-2.5-flash` |
| `gemini.discoveryModel` | Model for command discovery | `gemini-2.5-flash` |
| `gemini.maxRetries` | Retry attempts on failure | `3` |
| `gemini.timeoutMs` | Request timeout in milliseconds | `30000` |
| `capabilities.preFilterDevices` | Filter devices by command context | `true` |
| `capabilities.cacheSchemas` | Cache device schemas | `true` |

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Reporting Issues

1. Check if the issue already exists in [Issues](https://github.com/n-dryer/SmartThings-AI-Console/issues)
2. Create a new issue with a clear description
3. Include steps to reproduce, expected vs actual behavior
4. Add relevant logs or screenshots

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages: `git commit -m "Add: brief description"`
6. Push to your fork: `git push origin feature/your-feature-name`
7. Open a Pull Request with a detailed description

### Development Guidelines

- Follow existing code style and conventions
- Use TypeScript strict mode
- Add comments for complex logic
- Test with both simulated and real devices
- Ensure the build passes: `npm run build`

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with [Google AI Studio](https://ai.studio/)
- Powered by [Google Gemini AI](https://ai.google.dev/)
- Integrated with [SmartThings API](https://developer.smartthings.com/)
- UI components styled with [TailwindCSS](https://tailwindcss.com/)

---

## 🔐 Security Notice

**⚠️ Important**: This application stores API keys in browser local storage. This is **NOT secure for production environments**. 

- Only use this application on **trusted, personal computers**
- **Do not use** on shared or public computers
- **Do not expose** this application to the internet without additional security measures
- Consider implementing a backend service for production use

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/n-dryer/SmartThings-AI-Console/issues)
- **Discussions**: [GitHub Discussions](https://github.com/n-dryer/SmartThings-AI-Console/discussions)

---

<div align="center">

**Made with ❤️ using Google AI Studio**

[⬆ Back to Top](#smartthings-ai-console)

</div>
