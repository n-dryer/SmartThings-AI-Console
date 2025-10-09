# Command Reference

This document provides a comprehensive reference of commands you can use with SmartThings-AI-Console.

## Command Categories

- [Light Commands](#light-commands)
- [Switch Commands](#switch-commands)
- [TV Commands](#tv-commands)
- [Speaker Commands](#speaker-commands)
- [Thermostat Commands](#thermostat-commands)
- [Multi-Device Commands](#multi-device-commands)

## Light Commands

### Power Control

| Command | Example | Description |
|---------|---------|-------------|
| Turn on | "Turn on the living room light" | Turns on the specified light |
| Turn off | "Turn off bedroom light" | Turns off the specified light |
| Toggle | "Toggle kitchen light" | Switches light between on and off |

### Brightness Control

| Command | Example | Description |
|---------|---------|-------------|
| Set level | "Set bedroom light to 50%" | Sets brightness to specific percentage |
| Dim | "Dim the living room light to 20" | Reduces brightness to specific level |
| Brighten | "Set light to 100%" | Increases brightness to maximum or specified level |

### Color Control (for color-capable lights)

| Command | Example | Description |
|---------|---------|-------------|
| Set color | "Set bedroom light to blue" | Changes light color |
| Set temperature | "Set light to warm white" | Changes color temperature |

## Switch Commands

### Basic Control

| Command | Example | Description |
|---------|---------|-------------|
| Turn on | "Turn on the fan switch" | Activates the switch |
| Turn off | "Turn off the outlet" | Deactivates the switch |
| Toggle | "Toggle the garage switch" | Switches between on and off |

## TV Commands

### Power Control

| Command | Example | Description |
|---------|---------|-------------|
| Turn on | "Turn on the Samsung TV" | Powers on the TV |
| Turn off | "Turn off TV" | Powers off the TV |

### Volume Control

| Command | Example | Description |
|---------|---------|-------------|
| Set volume | "Set TV volume to 25" | Sets volume to specific level |
| Volume up | "Turn up the TV volume" | Increases volume |
| Volume down | "Turn down TV volume" | Decreases volume |
| Mute | "Mute the TV" | Mutes audio |
| Unmute | "Unmute TV" | Unmutes audio |

### Channel Control

| Command | Example | Description |
|---------|---------|-------------|
| Channel up | "Change channel up" | Changes to next channel |
| Channel down | "Channel down on TV" | Changes to previous channel |

### Input/Source Control

| Command | Example | Description |
|---------|---------|-------------|
| Change input | "Switch TV to HDMI 2" | Changes input source |

### Playback Control

| Command | Example | Description |
|---------|---------|-------------|
| Play | "Play on TV" | Starts playback |
| Pause | "Pause the TV" | Pauses playback |
| Stop | "Stop TV playback" | Stops playback |
| Rewind | "Rewind the TV" | Rewinds content |
| Fast forward | "Fast forward TV" | Fast forwards content |

## Speaker Commands

### Power Control

| Command | Example | Description |
|---------|---------|-------------|
| Turn on | "Turn on the living room speaker" | Powers on the speaker |
| Turn off | "Turn off speaker" | Powers off the speaker |

### Volume Control

| Command | Example | Description |
|---------|---------|-------------|
| Set volume | "Set speaker volume to 50" | Sets volume to specific level |
| Volume up | "Turn up speaker" | Increases volume |
| Volume down | "Turn down the speaker" | Decreases volume |
| Mute | "Mute the speaker" | Mutes audio |

### Playback Control

| Command | Example | Description |
|---------|---------|-------------|
| Play | "Play music on speaker" | Starts playback |
| Pause | "Pause the speaker" | Pauses playback |
| Stop | "Stop speaker" | Stops playback |
| Next track | "Next song on speaker" | Skips to next track |
| Previous track | "Previous song" | Goes to previous track |

## Thermostat Commands

### Temperature Control

| Command | Example | Description |
|---------|---------|-------------|
| Set temperature | "Set thermostat to 72 degrees" | Sets target temperature |
| Increase temp | "Turn up the heat to 75" | Raises temperature |
| Decrease temp | "Lower thermostat to 68" | Lowers temperature |

### Mode Control

| Command | Example | Description |
|---------|---------|-------------|
| Set mode | "Set thermostat to heat mode" | Changes operating mode |
| Auto mode | "Set thermostat to auto" | Sets automatic mode |
| Cool mode | "Set thermostat to cooling" | Sets cooling mode |
| Heat mode | "Set thermostat to heating" | Sets heating mode |
| Off | "Turn off thermostat" | Turns off HVAC system |

### Fan Control

| Command | Example | Description |
|---------|---------|-------------|
| Set fan mode | "Set fan to auto" | Changes fan operating mode |
| Fan on | "Turn on thermostat fan" | Runs fan continuously |

## Multi-Device Commands

### Room-Based Control

| Command | Example | Description |
|---------|---------|-------------|
| All devices in room | "Turn off all lights in the bedroom" | Controls all matching devices in specified room |
| All device types | "Turn on all lights" | Controls all devices of specified type |
| Everything in room | "Turn off everything in the living room" | Controls all devices in specified room |

### Device Type Control

| Command | Example | Description |
|---------|---------|-------------|
| All lights | "Turn off all lights" | Controls all light devices |
| All switches | "Turn on all switches" | Controls all switch devices |
| All TVs | "Turn off all TVs" | Controls all TV devices |

## Command Syntax Guidelines

### Basic Syntax

Commands generally follow these patterns:

1. **Action + Device**
   - "Turn on [device name]"
   - "Turn off [device name]"

2. **Action + Device + Value**
   - "Set [device name] to [value]"
   - "Dim [device name] to [percentage]"

3. **Action + All + Device Type**
   - "Turn on all lights"
   - "Turn off all switches"

4. **Action + All + Room**
   - "Turn off everything in the bedroom"
   - "Turn on all lights in the kitchen"

### Case Insensitivity

Commands are case-insensitive:
- ✅ "Turn on the Living Room Light"
- ✅ "turn on the living room light"
- ✅ "TURN ON THE LIVING ROOM LIGHT"

### Natural Language

The AI understands natural variations:
- "Turn on the living room light"
- "Switch on living room light"
- "Enable the living room light"
- "Living room light on"
- "Can you turn on the living room light?"

## Special Commands

### Ambiguous Requests

When a request is ambiguous, the AI will ask for clarification:

```
User: Turn on the light
AI: I found multiple lights. Which one would you like to control?
    - Living Room Light
    - Bedroom Light
    - Kitchen Light
```

### Unsupported Features

When a device doesn't support a capability, the AI provides guidance:

```
User: Set art mode on the TV
AI: I cannot perform 'art mode' specifically. Your TV may not support this feature.
    Try checking the device capabilities in the detail view or use the AI Command Discovery to create a custom control.
```

## Custom Commands via AI Discovery

For device-specific features not covered by standard commands, use the **AI Command Discovery** feature:

1. Navigate to device detail view
2. Click "Create Custom Control"
3. Describe the desired action in natural language
4. AI generates the appropriate command
5. Test and save as a reusable button

### Example Custom Commands

**Samsung TV Picture Modes:**
- "Set picture mode to Movie"
- "Enable Sports mode"
- "Switch to Dynamic picture"

**Smart Speaker Equalizer:**
- "Set equalizer to Bass Boost"
- "Enable Treble Boost mode"
- "Switch to Classical EQ"

**Advanced Thermostat Features:**
- "Set fan speed to high"
- "Enable eco mode"
- "Set humidity to 45%"

## Response Format

The AI responds with confirmation messages:

### Success Response
```
✓ Command executed successfully
✓ Living Room Light turned on
✓ Volume set to 25
```

### Error Response
```
✗ Command failed: Device not responding
✗ Device does not support this capability
✗ Invalid value provided
```

### Multiple Device Response
```
✓ 3 lights turned on successfully:
  - Living Room Light
  - Kitchen Light
  - Bedroom Light
```

## Tips for Best Results

1. **Be Specific**: Use full device names as they appear in your SmartThings app
2. **Check Capabilities**: View device details to see what commands are supported
3. **Use AI Discovery**: For advanced features, let the AI discover the correct commands
4. **Test First**: Always test AI-generated commands before saving as custom controls
5. **Natural Language**: Phrase commands naturally - the AI understands context

## API Command Format

Behind the scenes, commands are translated to SmartThings API calls:

```json
{
  "component": "main",
  "capability": "switch",
  "command": "on",
  "arguments": []
}
```

You can view the generated API commands in the Console's command preview panel.
