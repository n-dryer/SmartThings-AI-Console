<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# SmartThings AI Console

A web-based console to generate and execute commands for controlling Samsung SmartThings devices using natural language, powered by the Gemini API.

View your app in AI Studio: https://ai.studio/apps/drive/1U7HjIqZv8-Mx93UhIma-z8mywSupuOZo

## Features

- 🎙️ Natural language interface for SmartThings device control
- 🤖 AI-powered command generation using Google Gemini
- 📱 Support for TVs, lights, thermostats, and more
- 🔍 Device discovery and capability validation
- 🎨 Modern, responsive UI with bluish/cream theme
- ⚡ Real-time device status updates

## Prerequisites

- **Node.js** (v18 or higher recommended)
- **SmartThings Account** with devices configured
- **Gemini API Key** from [Google AI Studio](https://ai.google.dev/)
- **SmartThings Personal Access Token** from [SmartThings Account](https://account.smartthings.com/tokens)

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/n-dryer/SmartThings-AI-Console.git
   cd SmartThings-AI-Console
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure API keys:**
   - Copy `.env.example` to `.env.local`
   - Add your Gemini API key
   - Add your SmartThings Personal Access Token

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
├── src/                    # Source code
│   ├── components/        # React components
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API services and business logic
│   ├── utils/            # Utility functions
│   ├── data/             # Mock data and tool definitions
│   ├── App.tsx           # Main application component
│   └── index.tsx         # Application entry point
├── config/               # Application configuration
│   └── config.ts         # Gemini and capability settings
├── tests/                # Test files (unit, integration, e2e)
├── docs/                 # Documentation
├── index.html            # HTML entry point
├── vite.config.ts        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── .env.example          # Environment variables template
```

## Configuration

Edit `config/config.ts` to customize:
- Gemini model selection
- Timeout and retry settings
- Device filtering preferences

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.
