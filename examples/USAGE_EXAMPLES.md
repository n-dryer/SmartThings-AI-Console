# SmartThings-AI-Console Usage Examples

This document provides detailed examples of how to use the SmartThings-AI-Console application.

## Table of Contents
- [Basic Commands](#basic-commands)
- [Advanced Commands](#advanced-commands)
- [AI-Powered Command Discovery](#ai-powered-command-discovery)
- [Device Management](#device-management)
- [Custom Controls](#custom-controls)

## Basic Commands

### Controlling Lights

**Turn on a single light:**
```
User: Turn on the living room light
AI: Executing command for Living Room Light...
✓ Command executed successfully
```

**Dim lights:**
```
User: Set bedroom light to 30%
AI: Setting brightness level to 30%...
✓ Brightness adjusted to 30%
```

**Turn off multiple lights:**
```
User: Turn off all lights
AI: Turning off all lights in your home...
✓ 5 lights turned off successfully
```

### Controlling TVs and Media Devices

**Turn on TV:**
```
User: Turn on the Samsung TV
AI: Executing command for Samsung TV...
✓ Samsung TV turned on
```

**Change TV input:**
```
User: Switch Samsung TV to HDMI 2
AI: Changing input source to HDMI 2...
✓ Input source changed successfully
```

**Adjust volume:**
```
User: Set TV volume to 25
AI: Setting volume level to 25...
✓ Volume adjusted
```

### Controlling Thermostats

**Set temperature:**
```
User: Set thermostat to 72 degrees
AI: Setting temperature to 72°F...
✓ Temperature set to 72°F
```

**Change mode:**
```
User: Set thermostat to cooling mode
AI: Changing thermostat mode to cool...
✓ Mode changed to cooling
```

## Advanced Commands

### Room-Based Control

**Control all devices in a room:**
```
User: Turn off everything in the bedroom
AI: Turning off all devices in bedroom...
✓ Bedroom Light turned off
✓ Bedroom Speaker turned off
✓ 2 devices controlled successfully
```

### Time-Based Scenarios

**Morning routine:**
```
User: Good morning
AI: Executing morning routine...
✓ Living Room Light turned on (brightness: 80%)
✓ Kitchen Light turned on
✓ Thermostat set to 72°F
```

### Multi-Device Commands

**Control multiple specific devices:**
```
User: Turn on the living room and kitchen lights
AI: Turning on multiple lights...
✓ Living Room Light turned on
✓ Kitchen Light turned on
```

## AI-Powered Command Discovery

The SmartThings-AI-Console features AI-powered command discovery that allows you to create custom controls for device-specific features.

### Creating a Custom TV Picture Mode Control

1. **Open Device Detail View**: Click on your Samsung TV in the device list
2. **Click "Create Custom Control"**: Opens the Command Discovery Modal
3. **Describe the action**: 
   ```
   Set the picture mode to 'Movie'
   ```
4. **AI Generates Command**: The AI analyzes your device's capabilities and generates:
   ```json
   [
     {
       "component": "main",
       "capability": "custom.picturemode",
       "command": "setPictureMode",
       "arguments": ["Movie"]
     }
   ]
   ```
5. **Test Command**: Click "Test Command" to verify it works with your device
6. **Save as Button**: Give it a label like "Movie Mode" and save it

### Example Custom Controls

**Samsung TV Sound Mode:**
```
Input: "Set sound mode to Stadium"
Generated Command: setPictureMode with argument "Stadium"
Button Label: "Stadium Sound"
```

**Smart Speaker Equalizer:**
```
Input: "Set equalizer to Bass Boost"
Generated Command: setEqualizer with argument "BASS_BOOST"
Button Label: "Bass Boost"
```

**Thermostat Fan Speed:**
```
Input: "Set fan speed to high"
Generated Command: setFanSpeed with argument "high"
Button Label: "High Fan"
```

## Device Management

### Viewing Device Details

1. Click on any device in the sidebar
2. View comprehensive device information:
   - Device name and ID
   - Device type and manufacturer
   - All available capabilities
   - Current status
   - Custom controls (if any)

### Hiding/Unhiding Devices

**Hide a device:**
1. Click the eye icon next to a device in the list
2. Device is hidden from the main view

**Show hidden devices:**
1. Toggle "Show Hidden" switch in the device list
2. Click the eye-slash icon to unhide devices

### Sorting and Filtering

**Sort devices:**
- By Name (A-Z)
- By Type (grouped by device category)
- By Room (grouped by location)

**Filter devices:**
- All Devices
- Lights
- Switches
- TVs
- Speakers
- Thermostats
- Other

## Custom Controls

### Managing Custom Controls

**View custom controls:**
- Navigate to a device's detail page
- Custom controls appear as buttons below the device information

**Execute custom control:**
- Simply click the custom control button
- The pre-configured command sequence executes automatically

**Delete custom control:**
- Click the trash icon next to a custom control
- Confirm deletion in the modal

### Example Custom Control Workflows

**Gaming Setup:**
1. TV Custom Control: "Gaming Mode" (switches to Game picture mode)
2. Sound Bar Custom Control: "Game Audio" (enables gaming audio preset)
3. Lights Custom Control: "Gaming Ambiance" (dims to 20%, sets to blue)

**Movie Night:**
1. TV Custom Control: "Movie Mode" (switches to Cinema picture mode)
2. Lights Custom Control: "Cinema Lights" (dims all lights to 10%)
3. Thermostat Custom Control: "Cozy Temp" (sets to 70°F)

**Work From Home:**
1. Lights Custom Control: "Bright Work" (sets lights to 100%, daylight white)
2. Thermostat Custom Control: "Focus Temp" (sets to 68°F)
3. Speaker Custom Control: "Do Not Disturb" (mutes or sets low volume)

## Tips and Best Practices

### Natural Language Commands

The AI understands natural language, so you can phrase commands naturally:
- ✅ "Turn on the living room light"
- ✅ "Lights on in living room"
- ✅ "Living room lights on please"
- ✅ "Can you turn the living room light on?"

### Device Names

Use the device names as they appear in your SmartThings app for best results. The AI can handle:
- Exact device names: "Living Room Light"
- Partial names: "living room light" (case insensitive)
- Room references: "all lights in the bedroom"

### Capabilities Check

The AI automatically checks if a device supports a capability before executing:
- ❌ "Turn on the thermostat" → AI: "Thermostats don't support on/off commands. Try setting a temperature or mode."
- ✅ "Set thermostat to 72" → Successfully sets temperature

### Error Handling

If a command fails, the AI provides helpful feedback:
```
User: Enable art mode on the TV
AI: I cannot perform 'art mode' specifically. Your device may not support this feature. 
    Try asking for something like 'turn on' or check the device's capabilities in the detail view.
```

## Troubleshooting

### Command Not Working

1. **Verify device capability**: Check the device detail view to see available capabilities
2. **Try the AI Command Discovery**: Use it to generate the correct command
3. **Check device status**: Ensure the device is online and responding

### AI Not Understanding

1. **Be more specific**: Instead of "set the mood," try "dim living room light to 20%"
2. **Use device names**: Reference specific device names from your list
3. **Check for ambiguity**: "Turn on the light" → Which light? Be specific.

### Custom Control Not Saving

1. **Test first**: Always test a generated command before saving
2. **Unique label**: Ensure the button label is descriptive and unique
3. **Check device connection**: Device must be responding for the test to succeed

## Video Demos

_Coming soon: Video demonstrations will be added showing:_
- Setting up the application
- Basic voice commands in action
- Creating custom controls with AI
- Managing multiple devices
- Advanced automation scenarios
