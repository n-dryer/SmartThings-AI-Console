# Usage Guide

Learn how to effectively use the SmartThings AI Console to control your smart home devices.

## Overview

The SmartThings AI Console provides three main ways to interact with your devices:
1. **Natural Language Console** - Type commands in plain English
2. **Device Controls** - Use built-in and custom controls
3. **Device List** - View and manage all your devices

## Getting Started

### First Time Setup

1. Open the application in your browser
2. Navigate to Settings (gear icon in sidebar)
3. Configure your API keys:
   - Enter SmartThings Personal Access Token
   - Verify Gemini API Key is set
4. Validate both keys
5. Save your configuration

### Interface Overview

The application has a sidebar with three main pages:

- **💬 Console** - Natural language command interface
- **🏠 Devices** - Device list and controls
- **⚙️ Settings** - API key configuration

## Using the Console

The Console page allows you to control devices using natural language.

### Basic Commands

Simply type what you want to do:

```
Turn on the living room lights
```

```
Set the thermostat to 72 degrees
```

```
Dim the bedroom lights to 50%
```

### Multi-Device Commands

Control multiple devices at once:

```
Turn off all lights
```

```
Set all TVs to Netflix
```

### Query Commands

Ask about device status:

```
What's the temperature in the house?
```

```
Are the lights on in the bedroom?
```

```
Show me all devices
```

### Tips for Better Results

- **Be specific**: Include the device name or location
- **Use natural language**: Speak as you would to a person
- **Be clear**: Simple, direct commands work best
- **Include units**: Specify degrees, percentages, etc.

### Command History

The console maintains a conversation history, allowing the AI to understand context:

```
You: Turn on the living room TV
AI: I've turned on the living room TV.

You: Set it to HDMI 2
AI: I've changed the living room TV to HDMI 2.
```

## Using the Devices Page

The Devices page provides a visual interface for managing your SmartThings devices.

### Device List Features

- **Search**: Filter devices by name
- **Sort**: Sort by name, status, or type
- **Filter**: Filter by device category (TV, Light, Speaker, etc.)

### Device Cards

Each device card shows:
- Device name and type
- Current status
- Available controls
- Custom controls (if any)

### Built-in Controls

Depending on the device type, you'll see different controls:

#### TV Controls
- Power on/off
- Channel/input selection
- Volume control
- Mute/unmute

#### Light Controls
- On/off toggle
- Brightness slider
- Color controls (if supported)

#### Thermostat Controls
- Temperature adjustment
- Mode selection (heat, cool, auto)
- Fan control

#### Speaker Controls
- Volume adjustment
- Play/pause
- Track navigation

## Creating Custom Controls

The AI can help you create custom controls for specific actions.

### Using Command Discovery

1. Navigate to a device in the Devices page
2. Click the "✨ Create Custom Control" button
3. Describe the action you want:
   ```
   Set the picture mode to 'Movie'
   ```
4. Review the generated command
5. Click "Test Command" to verify it works
6. Give it a label (e.g., "Movie Mode")
7. Click "Save" to create the custom control

### Custom Control Types

You can create different types of controls:

- **Buttons**: Single-click actions
- **Sliders**: Adjust values with a slider
- **Text Inputs**: Enter custom values

### Managing Custom Controls

- Custom controls appear alongside built-in controls
- Edit or delete controls from the device card
- Controls are saved in browser storage

## Advanced Usage

### Chaining Commands

Describe multiple actions in one command:

```
Turn on the living room TV, set it to HDMI 1, and turn on the soundbar
```

### Conditional Commands

Use if/then logic:

```
If the bedroom lights are on, turn them off
```

### Scene Creation

Create multi-device scenes:

```
Movie mode: dim the lights to 20%, turn on the TV, and set the soundbar to surround mode
```

## Best Practices

### 1. Use Descriptive Device Names

Ensure your devices have clear, unique names in the SmartThings app:
- ✅ "Living Room Main Lights"
- ❌ "Lights 1"

### 2. Test Commands Before Saving

Always test custom controls before saving them:
- Verify they work as expected
- Check for unwanted side effects
- Ensure they're reliable

### 3. Organize Custom Controls

Create custom controls for frequently used actions:
- Common scenes (movie mode, bedtime)
- Complex multi-step commands
- Device-specific features not in the UI

### 4. Clear Communication

When commands don't work:
- Be more specific about the device
- Break complex commands into steps
- Check device status first

## Troubleshooting Usage Issues

### Command Not Recognized

**Problem**: The AI doesn't understand your command

**Solutions**:
- Rephrase the command more clearly
- Be more specific about the device name
- Use device names exactly as they appear in the Devices list
- Break complex commands into simpler ones

### Device Not Responding

**Problem**: Device doesn't execute the command

**Solutions**:
- Verify the device is online in the SmartThings app
- Check if the device supports the capability
- Ensure your SmartThings token has the correct permissions
- Try controlling the device directly in the SmartThings app

### Custom Control Not Working

**Problem**: Saved custom control fails

**Solutions**:
- Delete and recreate the control
- Test the command in the Console first
- Verify the device still supports the capability
- Check if device firmware has been updated

### Slow Response Times

**Problem**: Commands take too long to execute

**Solutions**:
- Check your internet connection
- Verify Gemini API is responding (check Settings)
- Try simpler commands first
- Restart the application

## Keyboard Shortcuts

- **Enter**: Send command in Console
- **Esc**: Close modals
- **Ctrl/Cmd + K**: Focus search (Devices page)

## Privacy & Security

### Data Storage

- API keys stored in browser local storage
- Custom controls stored locally
- No command history sent to external servers
- AI interactions use Google Gemini API

### Security Recommendations

- Use the application only on trusted devices
- Don't share your API keys
- Clear browser data when using shared computers
- Rotate API keys regularly

## Next Steps

- Explore [Advanced Configuration](configuration.md)
- Check [Troubleshooting Guide](troubleshooting.md) for common issues
- Return to [Documentation Home](index.md)
