# SmartThings AI Console

Welcome to the SmartThings AI Console documentation! This project enables natural language control of SmartThings devices using Google's Gemini AI.

## Overview

SmartThings AI Console is a web-based application that bridges the gap between natural language commands and SmartThings device control. Using Google's Gemini AI, you can control your smart home devices through conversational commands.

## Key Features

- 🤖 **AI-Powered Control** - Use natural language to control your devices
- 🏠 **SmartThings Integration** - Full integration with Samsung SmartThings ecosystem
- 🎨 **Modern UI** - Clean, intuitive interface built with React and TypeScript
- ⚡ **Real-time Updates** - See device status changes instantly
- 🔧 **Custom Commands** - Create and save custom device controls
- 🔒 **Secure** - API keys stored locally in browser storage

## Quick Start

1. **Prerequisites**
   - Node.js (v16 or higher)
   - SmartThings Personal Access Token
   - Google Gemini API Key

2. **Installation**
   ```bash
   git clone https://github.com/n-dryer/SmartThings-AI-Console.git
   cd SmartThings-AI-Console
   npm install
   ```

3. **Configuration**
   - Set your `GEMINI_API_KEY` in `.env.local`
   - Configure your SmartThings API key in the Settings page

4. **Run the Application**
   ```bash
   npm run dev
   ```

## Documentation

- [Installation Guide](installation.md) - Detailed setup instructions
- [Configuration](configuration.md) - Configure API keys and settings
- [Usage Guide](usage.md) - How to use the console
- [Troubleshooting](troubleshooting.md) - Common issues and solutions

## Technology Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API
- **IoT Platform**: Samsung SmartThings

## Community

- **GitHub Discussions** - Ask questions and share ideas
- **Issues** - Report bugs and request features
- **Contributing** - See [CONTRIBUTING.md](../CONTRIBUTING.md)

## License

This project is open source and available under the [MIT License](../LICENSE).

## Getting Help

If you encounter any issues or have questions:

1. Check the [Troubleshooting Guide](troubleshooting.md)
2. Search existing [GitHub Issues](https://github.com/n-dryer/SmartThings-AI-Console/issues)
3. Ask in [GitHub Discussions](https://github.com/n-dryer/SmartThings-AI-Console/discussions)
4. Create a new issue with detailed information

## Acknowledgments

- Google Gemini AI for natural language processing
- Samsung SmartThings for device integration
- The open-source community for inspiration and support
