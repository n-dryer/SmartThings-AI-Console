## 📖 Overview

# SmartThings AI Console

AI-powered console for controlling SmartThings devices using natural language with Google Gemini.

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

## Overview

This application enables natural language control of Samsung SmartThings devices through an intuitive web interface powered by Google's Gemini AI. Control your lights, TVs, thermostats, and more using conversational commands.

- **Conversational Control**: Control devices using natural language like "Turn on the living room lights" or "Set the TV to movie mode"
- **Multi-Device Commands**: Execute complex scenarios affecting multiple devices simultaneously
- **Device Discovery**: Explore device capabilities and create custom control buttons
- **Smart Home Automation**: Quickly test and validate SmartThings commands before integrating them into automations

## ✨ Features

- 🤖 **AI-Powered Control** - Use natural language to control your devices
- 🏠 **SmartThings Integration** - Full integration with Samsung SmartThings ecosystem
- 🎨 **Modern UI** - Clean, intuitive interface built with React and TypeScript
- ⚡ **Real-time Updates** - See device status changes instantly
- 🔧 **Custom Commands** - Create and save custom device controls
- 🎯 **Multi-Device Support** - Control TVs, lights, speakers, thermostats, and more

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- SmartThings Personal Access Token ([Get one here](https://account.smartthings.com/tokens))
- Google Gemini API Key ([Get one here](https://ai.google.dev/aistudio))

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/n-dryer/SmartThings-AI-Console.git
   cd SmartThings-AI-Console
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set the `GEMINI_API_KEY` in `.env.local`:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. Run the app:
   ```bash
   npm run dev
   ```

5. Configure your SmartThings API key in the Settings page

## 📖 Documentation

Comprehensive documentation is available in the [docs](docs/) folder:

- [Installation Guide](docs/installation.md) - Detailed setup instructions
- [Configuration Guide](docs/configuration.md) - Configure API keys and settings
- [Usage Guide](docs/usage.md) - How to use the console
- [Troubleshooting Guide](docs/troubleshooting.md) - Common issues and solutions

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details on:
- Code of conduct
- Development setup
- Coding standards
- Pull request process

## 🌐 Community

- **[GitHub Discussions](https://github.com/n-dryer/SmartThings-AI-Console/discussions)** - Ask questions, share ideas, and connect with the community
- **[Issues](https://github.com/n-dryer/SmartThings-AI-Console/issues)** - Report bugs and request features
- **[Repository Setup Guide](REPOSITORY_SETUP.md)** - Information for maintainers on configuring GitHub features

## 📋 Repository Setup

For maintainers and contributors interested in improving project discoverability:
- See [Repository Setup Guide](REPOSITORY_SETUP.md) for instructions on enabling GitHub Discussions, adding topics, and setting up GitHub Pages
- See [Recommended Topics](.github-topics.md) for suggested repository tags

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **AI**: Google Gemini API
- **IoT Platform**: Samsung SmartThings

## 📝 License

This project is open source. See the repository for license details.

## 🙏 Acknowledgments

- Google Gemini AI for natural language processing
- Samsung SmartThings for device integration
- The open-source community for inspiration and support
