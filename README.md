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

# SmartThings-AI-Console

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-19.2.0-61dafb)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178c6)](https://www.typescriptlang.org/)

An intelligent, AI-powered web console for controlling your SmartThings devices using natural language commands. Built with React, TypeScript, and Google's Gemini AI, this application makes smart home control intuitive and accessible.

## 🌟 Features

### Natural Language Control
- **Conversational Commands**: Control your devices using plain English (e.g., "Turn on the living room light", "Set thermostat to 72 degrees")
- **Multi-Device Support**: Control multiple devices simultaneously with single commands
- **Room-Based Control**: Manage all devices in a room with one command

### AI-Powered Command Discovery
- **Custom Control Creation**: Let AI discover device-specific commands (e.g., TV picture modes, speaker equalizers)
- **Test Before Save**: Verify commands work with your devices before saving
- **One-Click Actions**: Save discovered commands as reusable buttons

### Comprehensive Device Management
- **Device List View**: See all your SmartThings devices organized by room or type
- **Device Details**: View comprehensive information about each device including capabilities and status
- **Hide/Show Devices**: Customize your device list by hiding unused devices
- **Sort & Filter**: Organize devices by name, type, or room

### Intelligent Command Processing
- **Capability Verification**: AI automatically checks if devices support requested actions
- **Error Handling**: Helpful feedback when commands fail or devices don't support features
- **Command Preview**: See the actual API commands being sent to your devices

### Modern User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Theme**: Eye-friendly dark blue/cream color palette
- **Real-Time Feedback**: Instant confirmation of command execution
- **Simulation Mode**: Try the app without API keys to explore features

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** version 18.0.0 or higher ([Download](https://nodejs.org))
- **SmartThings Account** with devices set up ([Sign up](https://account.smartthings.com))
- **SmartThings Personal Access Token** ([Generate token](https://account.smartthings.com/tokens))
- **Google Gemini API Key** ([Get API key](https://aistudio.google.com/app/apikey))

## 🚀 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/n-dryer/SmartThings-AI-Console.git
cd SmartThings-AI-Console
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure API Keys

The application requires two API keys:

#### SmartThings Personal Access Token

1. Go to [SmartThings Personal Access Tokens](https://account.smartthings.com/tokens)
2. Click "Generate new token"
3. Give it a name (e.g., "AI Console")
4. Select the following scopes:
   - `r:devices:*` (Read devices)
   - `x:devices:*` (Execute commands on devices)
5. Copy the generated token

#### Google Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the generated key

#### Set API Keys in the Application

You have two options:

**Option A: Environment Variables (Recommended for development)**
```bash
# Create a .env.local file
echo "GEMINI_API_KEY=your_gemini_api_key_here" > .env.local
```

**Option B: Settings Page (Recommended for production)**
1. Start the application (see below)
2. Click "Settings" in the header
3. Enter your SmartThings token and Gemini API key
4. Click "Save & Validate"

### 4. Run the Application

```bash
npm run dev
```

The application will start at `http://localhost:5173` (or another port if 5173 is in use).

### 5. Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📖 Usage

### Basic Commands

**Controlling Lights:**
```
"Turn on the living room light"
"Set bedroom light to 50%"
"Turn off all lights"
```

**Controlling TVs:**
```
"Turn on the Samsung TV"
"Set TV volume to 25"
"Mute the TV"
```

**Controlling Thermostats:**
```
"Set thermostat to 72 degrees"
"Set thermostat to cooling mode"
```

**Multi-Device Commands:**
```
"Turn off everything in the bedroom"
"Turn on all lights"
```

### Creating Custom Controls

1. Click on a device in the sidebar to open its detail view
2. Click "Create Custom Control"
3. Describe the action you want (e.g., "Set picture mode to Movie")
4. AI generates the command and displays it for review
5. Click "Test Command" to verify it works
6. Give it a label (e.g., "Movie Mode") and save

Your custom control appears as a button in the device detail view for instant one-click access.

### Device Management

**Hiding Devices:**
- Click the eye icon (👁️) next to a device to hide it from the main view

**Viewing Hidden Devices:**
- Toggle the "Show Hidden" switch to see and manage hidden devices

**Sorting Devices:**
- Use the sort dropdown to organize by Name, Type, or Room

**Filtering Devices:**
- Use the filter dropdown to show only specific device types (Lights, Switches, TVs, etc.)

## 📚 Documentation

- **[Usage Examples](examples/USAGE_EXAMPLES.md)** - Detailed examples with expected outputs
- **[Command Reference](examples/COMMAND_REFERENCE.md)** - Comprehensive command documentation
- **[Scenarios](examples/SCENARIOS.md)** - Real-world usage scenarios and use cases

## 🎬 Screenshots and Demos

### Main Console Interface
> **Note**: Add screenshots of your running application here. Example:
> - Main console with device list
> - Command input with AI response
> - Device detail view with custom controls

### AI Command Discovery in Action
> **Note**: Add screenshots or GIFs showing:
> - Creating a custom control
> - Testing a generated command
> - Saved custom controls in device view

### Example Commands and Responses

**Example 1: Simple Light Control**
```
User: Turn on the living room light
AI: ✓ Living Room Light turned on
```

**Example 2: Setting Temperature**
```
User: Set thermostat to 72 degrees
AI: Setting temperature to 72°F...
✓ Temperature set to 72°F
```

**Example 3: Multi-Device Control**
```
User: Turn off all lights in the bedroom
AI: Turning off all lights in bedroom...
✓ Bedroom Light turned off
✓ Bedroom Lamp turned off
✓ 2 devices controlled successfully
```

**Example 4: Custom Control Creation**
```
User: [In device detail view, creates custom control]
Input: "Set picture mode to Movie"
AI: Generated command:
{
  "component": "main",
  "capability": "custom.picturemode",
  "command": "setPictureMode",
  "arguments": ["Movie"]
}
User: [Tests command] ✓ Command successful
User: [Saves with label "Movie Mode"]
AI: ✓ Custom control "Movie Mode" saved
```

## 🏗️ Architecture Overview

### Technology Stack

- **Frontend Framework**: React 19.2.0 with TypeScript
- **Build Tool**: Vite
- **AI Integration**: Google Gemini API (gemini-2.5-flash model)
- **Smart Home API**: SmartThings REST API
- **Styling**: Tailwind CSS
- **Validation**: Zod for schema validation

### Project Structure

```
SmartThings-AI-Console/
├── components/          # React components
│   ├── CommandDiscoveryModal.tsx   # AI command discovery UI
│   ├── Console.tsx                 # Chat console
│   ├── DeviceDetailView.tsx        # Device details & controls
│   ├── DeviceList.tsx              # Device sidebar
│   ├── Header.tsx                  # App header
│   ├── SettingsPage.tsx            # API key configuration
│   └── icons/                      # Icon components
├── services/            # Business logic and API calls
│   ├── geminiService.ts            # AI integration
│   ├── smartThings/                # SmartThings API
│   ├── dynamicControlService.ts    # Custom controls storage
│   └── promptService.ts            # AI prompt engineering
├── hooks/               # React custom hooks
│   ├── useCommandProcessor.ts      # Command processing logic
│   └── useDeviceManager.ts         # Device management logic
├── examples/            # Documentation and examples
│   ├── USAGE_EXAMPLES.md
│   ├── COMMAND_REFERENCE.md
│   └── SCENARIOS.md
├── types.ts             # TypeScript type definitions
├── schemas.ts           # Zod validation schemas
├── config.ts            # Application configuration
└── App.tsx              # Main application component
```

### How It Works

1. **User Input**: User types natural language command in the console
2. **AI Processing**: Gemini AI analyzes command and determines appropriate device actions
3. **Capability Verification**: System checks if target devices support requested capabilities
4. **Command Generation**: AI generates SmartThings API commands
5. **Execution**: Commands are sent to SmartThings API
6. **Feedback**: Results are displayed to user with confirmation or error messages

### Data Flow

```
User Input → Gemini AI → Command Parser → Capability Check → SmartThings API → Device → Response
```

### Local Storage

The application uses browser localStorage to save:
- API keys (encrypted in practice, stored securely)
- Custom controls
- Device visibility preferences
- User settings

## 🔧 Configuration

### Application Settings (`config.ts`)

```typescript
export const config = {
  gemini: {
    model: 'gemini-2.5-flash',
    discoveryModel: 'gemini-2.5-flash',
    maxRetries: 3,
    timeoutMs: 30000,
  },
  capabilities: {
    preFilterDevices: true,
    cacheSchemas: true,
  }
};
```

**Configuration Options:**
- `gemini.model`: AI model for command processing
- `gemini.discoveryModel`: AI model for command discovery
- `gemini.maxRetries`: Number of retry attempts for API calls
- `gemini.timeoutMs`: Timeout for AI requests (milliseconds)
- `capabilities.preFilterDevices`: Filter devices by supported capabilities
- `capabilities.cacheSchemas`: Cache device capability schemas for performance

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Reporting Issues

If you find a bug or have a feature request:
1. Check if the issue already exists in [Issues](https://github.com/n-dryer/SmartThings-AI-Console/issues)
2. If not, create a new issue with:
   - Clear description of the problem or feature
   - Steps to reproduce (for bugs)
   - Expected vs actual behavior
   - Screenshots if applicable

### Submitting Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to your branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Development Guidelines

- Follow existing code style and conventions
- Add comments for complex logic
- Update documentation for new features
- Test on multiple device types if possible
- Ensure TypeScript types are properly defined

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google Gemini AI** for natural language processing capabilities
- **SmartThings** for the comprehensive smart home API
- **React and Vite** for the modern development framework
- **Tailwind CSS** for the styling framework

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/n-dryer/SmartThings-AI-Console/issues)
- **Discussions**: [GitHub Discussions](https://github.com/n-dryer/SmartThings-AI-Console/discussions)

## 🔮 Roadmap

Future enhancements being considered:
- [ ] Voice command input
- [ ] Saved scenario presets
- [ ] Scheduled automation
- [ ] Integration with SmartThings Scenes and Routines
- [ ] Multi-language support
- [ ] WebSocket support for real-time device status updates
- [ ] Mobile app version
- [ ] Advanced analytics and usage statistics

## 🌐 Links

- **Live Demo**: [AI Studio App](https://ai.studio/apps/drive/1U7HjIqZv8-Mx93UhIma-z8mywSupuOZo)
- **SmartThings Developer**: [developer.smartthings.com](https://developer.smartthings.com)
- **Google AI Studio**: [aistudio.google.com](https://aistudio.google.com)

---

**Made with ❤️ for the smart home community**
