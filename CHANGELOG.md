# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- Restructured repository to follow 2025 best practices
  - Moved all source code to `src/` directory
  - Created `config/` directory for application configuration
  - Added `tests/` directory for future test infrastructure
  - Created `docs/` directory for documentation
  - Enhanced README with comprehensive project information
  - Added `.env.example` for environment setup
  - Updated all build configurations (Vite, Tailwind, TypeScript)
  - Created migration guide and restructure documentation

## [0.0.0] - Initial Release

### Added
- Natural language interface for SmartThings device control
- AI-powered command generation using Google Gemini
- Support for TVs, lights, thermostats, and other SmartThings devices
- Device discovery and capability validation
- Modern UI with bluish/cream theme
- Real-time device status updates
- Command discovery modal for creating custom controls
- Settings page for API key configuration
- Simulation mode for testing without real devices
