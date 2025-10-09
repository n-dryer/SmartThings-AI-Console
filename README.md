# SmartThings AI Console

An intelligent control interface for SmartThings devices powered by Google Gemini AI. Control your smart home devices using natural language commands.

## Features

- 🤖 Natural language device control using AI
- 🏠 Support for multiple device types (TVs, lights, speakers, thermostats)
- 🎮 Interactive device controls and custom command creation
- 🔍 Device discovery and capability detection
- 💾 Save and reuse custom device controls
- 🎨 Modern, responsive UI with dark theme

## Prerequisites

- Node.js (v16 or higher)
- SmartThings Personal Access Token
- Google Gemini API Key

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Keys

Create a `.env.local` file in the project root and add your API keys:

```
GEMINI_API_KEY=your_gemini_api_key_here
```

You'll also need to configure your SmartThings Personal Access Token in the app's settings page after launching.

### 3. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

## Configuration

Edit `config.ts` to customize:
- Gemini model settings
- Retry and timeout parameters
- Device pre-filtering options
- Schema caching behavior

## Usage

1. Enter your SmartThings Personal Access Token in the Settings page
2. Your devices will automatically be discovered and displayed
3. Use natural language commands to control your devices (e.g., "Turn on the living room lights", "Set TV volume to 20")
4. Create custom controls for specific device actions using the AI command discovery feature

## License

This project is available under the MIT License.
