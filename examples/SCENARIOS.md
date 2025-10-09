# Real-World Usage Scenarios

This document presents practical scenarios demonstrating how SmartThings-AI-Console can be used in everyday life.

## Table of Contents
- [Morning Routines](#morning-routines)
- [Evening/Night Routines](#evening-night-routines)
- [Entertainment Scenarios](#entertainment-scenarios)
- [Work From Home](#work-from-home)
- [Energy Saving](#energy-saving)
- [Away From Home](#away-from-home)
- [Custom Device Features](#custom-device-features)

## Morning Routines

### Scenario 1: Gentle Wake-Up

**Goal**: Gradually wake up with lights and comfortable temperature

**Commands**:
```
1. "Set bedroom light to 20%"
2. Wait a few minutes...
3. "Set bedroom light to 50%"
4. "Set thermostat to 72 degrees"
5. "Turn on the coffee maker" (if you have a smart switch connected)
```

**Result**: Lights gradually brighten, temperature adjusts, and coffee starts brewing.

### Scenario 2: Quick Morning Prep

**Goal**: Turn on essential devices for morning routine

**Command**:
```
"Turn on all lights in the bedroom and bathroom"
```

**Result**: All bedroom and bathroom lights activate, providing visibility for morning preparation.

### Scenario 3: Morning News

**Goal**: Start the day with news and information

**Commands**:
```
1. "Turn on the living room TV"
2. "Set TV volume to 20"
3. "Turn on living room lights to 70%"
```

**Result**: TV powers on at comfortable volume, with adequate lighting.

## Evening/Night Routines

### Scenario 1: Sunset Ambiance

**Goal**: Create comfortable evening atmosphere

**Commands**:
```
1. "Dim all lights to 40%"
2. "Set thermostat to 68 degrees"
```

**Result**: Lights dim across the house, temperature lowers for comfortable sleeping.

### Scenario 2: Bedtime

**Goal**: Prepare the house for sleep

**Commands**:
```
1. "Turn off all lights except bedroom"
2. "Set bedroom light to 10%"
3. "Turn off all TVs"
4. "Set thermostat to 66 degrees"
```

**Result**: House secures for night with minimal lighting and sleep-friendly temperature.

### Scenario 3: Late Night Reading

**Goal**: Comfortable reading environment

**Commands**:
```
1. "Set bedroom light to 30%"
2. "Turn off all other lights"
```

**Result**: Just enough light for reading without disturbing partner or straining eyes.

## Entertainment Scenarios

### Scenario 1: Movie Night

**Goal**: Create cinema-like experience

**Setup Phase - Commands**:
```
1. "Turn on the Samsung TV"
2. "Set TV volume to 30"
3. "Dim living room lights to 5%"
4. "Turn off kitchen lights"
5. "Set thermostat to 70 degrees"
```

**Custom Control (via AI Discovery)**:
```
Device: Samsung TV
Action: "Set picture mode to Movie"
Button Label: "Movie Mode"
```

**Result**: TV ready with optimal picture settings, ambient lighting, comfortable temperature.

### Scenario 2: Gaming Session

**Goal**: Optimize environment for gaming

**Commands**:
```
1. "Turn on the gaming room TV"
2. "Set TV volume to 35"
3. "Set gaming room lights to 40%"
```

**Custom Controls (via AI Discovery)**:
```
Device: Samsung TV
Action: "Set picture mode to Game"
Button Label: "Game Mode"

Device: Living Room Lights (if color-capable)
Action: "Set color to blue"
Button Label: "Gaming Blue"
```

**Result**: Gaming-optimized picture mode, comfortable lighting, immersive audio.

### Scenario 3: Music Listening

**Goal**: Set up for music enjoyment

**Commands**:
```
1. "Turn on the living room speaker"
2. "Set speaker volume to 45"
3. "Dim living room lights to 30%"
```

**Custom Control (via AI Discovery)**:
```
Device: Speaker
Action: "Set equalizer to Bass Boost"
Button Label: "Bass Mode"
```

**Result**: Speaker ready with preferred audio profile and ambient lighting.

### Scenario 4: Sports Viewing

**Goal**: Optimize for watching live sports

**Commands**:
```
1. "Turn on the living room TV"
2. "Set TV volume to 40"
3. "Set living room lights to 60%"
```

**Custom Control (via AI Discovery)**:
```
Device: Samsung TV
Action: "Set picture mode to Sports"
Button Label: "Sports Mode"
```

**Result**: Bright picture optimized for sports, adequate lighting, enhanced audio.

## Work From Home

### Scenario 1: Start Work Day

**Goal**: Set up productive work environment

**Commands**:
```
1. "Turn on office lights to 100%"
2. "Set thermostat to 68 degrees"
3. "Turn off all other lights"
```

**Result**: Bright, focused workspace with comfortable temperature.

### Scenario 2: Video Call Setup

**Goal**: Prepare for professional video call

**Commands**:
```
1. "Set office light to 90%"
2. "Turn off bedroom TV" (minimize background noise)
3. "Set office speaker to low volume" (for notification sounds)
```

**Result**: Well-lit video call environment with minimal distractions.

### Scenario 3: Focus Time

**Goal**: Minimize distractions during deep work

**Commands**:
```
1. "Turn off living room TV"
2. "Mute all speakers"
3. "Set office lights to 85%"
```

**Result**: Distraction-free environment optimized for concentration.

### Scenario 4: End of Work Day

**Goal**: Transition from work to personal time

**Commands**:
```
1. "Turn off office lights"
2. "Turn on living room lights to 70%"
3. "Set thermostat to 72 degrees"
```

**Result**: Clear delineation between work and personal spaces.

## Energy Saving

### Scenario 1: Leaving Home

**Goal**: Minimize energy consumption when away

**Commands**:
```
1. "Turn off all lights"
2. "Turn off all TVs"
3. "Turn off all speakers"
4. "Set thermostat to 78 degrees" (summer) or "60 degrees" (winter)
```

**Result**: Significant energy savings while maintaining minimal climate control.

### Scenario 2: Overnight Energy Savings

**Goal**: Reduce energy use during sleep

**Commands**:
```
1. "Turn off all lights except bedroom"
2. "Set bedroom light to 5%"
3. "Turn off all TVs and speakers"
4. "Set thermostat to 65 degrees"
```

**Result**: Minimal energy consumption while maintaining comfort.

### Scenario 3: Daytime Natural Light

**Goal**: Utilize natural daylight

**Commands**:
```
1. "Turn off all lights"
2. "Turn off TV" (reduce screen time)
```

**Result**: Zero lighting energy consumption during bright daylight hours.

## Away From Home

### Scenario 1: Vacation Mode

**Goal**: Secure home while on extended trip

**Commands Before Leaving**:
```
1. "Turn off all lights"
2. "Turn off all TVs"
3. "Turn off all speakers"
4. "Set thermostat to 80 degrees" (summer to save energy)
```

**Optional Security** (with smart switches):
```
Evening: "Turn on living room light" (simulate presence)
Night: "Turn off living room light"
```

### Scenario 2: Quick Errand

**Goal**: Minimize energy use during short absence

**Commands**:
```
1. "Turn off all lights"
2. "Turn off TV"
```

**Keep Running**:
- Thermostat (minimal adjustment)
- Any security devices

### Scenario 3: Coming Home

**Goal**: Prepare home before arrival (via remote control)

**Commands** (if accessing remotely):
```
1. "Turn on living room lights to 60%"
2. "Set thermostat to 72 degrees"
3. "Turn on entry lights"
```

**Result**: Comfortable, well-lit home upon arrival.

## Custom Device Features

### Scenario 1: Samsung TV Advanced Features

**Goal**: Access TV-specific features not available via standard commands

**Using AI Command Discovery**:

```
Custom Control 1:
Input: "Set picture mode to Movie"
Result: Creates button "Movie Mode"

Custom Control 2:
Input: "Set picture mode to Sports"
Result: Creates button "Sports Mode"

Custom Control 3:
Input: "Set picture mode to Dynamic"
Result: Creates button "Dynamic Mode"

Custom Control 4:
Input: "Enable game mode"
Result: Creates button "Game Mode"
```

**Usage**: Single-click buttons to instantly switch TV picture profiles.

### Scenario 2: Smart Thermostat Advanced Settings

**Goal**: Control advanced thermostat features

**Using AI Command Discovery**:

```
Custom Control 1:
Input: "Set fan speed to high"
Result: Creates button "High Fan"

Custom Control 2:
Input: "Set fan speed to low"
Result: Creates button "Low Fan"

Custom Control 3:
Input: "Enable eco mode"
Result: Creates button "Eco Mode"
```

**Usage**: Quick access to fan controls and energy-saving modes.

### Scenario 3: Speaker Audio Profiles

**Goal**: Create quick-access audio presets

**Using AI Command Discovery**:

```
Custom Control 1:
Input: "Set equalizer to Bass Boost"
Result: Creates button "Bass Boost"

Custom Control 2:
Input: "Set equalizer to Treble Boost"
Result: Creates button "Treble"

Custom Control 3:
Input: "Set equalizer to Classical"
Result: Creates button "Classical EQ"
```

**Usage**: Instantly switch between audio profiles for different content types.

### Scenario 4: Color-Capable Lights

**Goal**: Create lighting scenes with custom colors

**Using AI Command Discovery** (if device supports):

```
Custom Control 1:
Input: "Set color to warm orange and brightness to 40%"
Result: Creates button "Sunset"

Custom Control 2:
Input: "Set color to blue and brightness to 30%"
Result: Creates button "Ocean"

Custom Control 3:
Input: "Set color to red and brightness to 50%"
Result: Creates button "Romance"
```

**Usage**: One-click scene changes for different moods and activities.

## Combined Scenarios

### Ultimate Movie Night Setup

**Prerequisites**: Create these custom controls first via AI Discovery:
- TV: "Movie Mode" button
- Lights: "Cinema Dim" button (if color-capable: dim blue at 5%)

**Commands**:
```
1. "Turn on the Samsung TV"
2. "Set TV volume to 28"
3. [Click "Movie Mode" custom button]
4. [Click "Cinema Dim" custom button] or "Dim all lights to 5%"
5. "Set thermostat to 70 degrees"
```

**Result**: Professional cinema experience at home.

### Complete Smart Home Morning

**Prerequisites**: Custom controls for specific needs

**Commands**:
```
1. "Set bedroom light to 30%"
2. "Set thermostat to 72 degrees"
3. Wait 10 minutes...
4. "Set bedroom light to 70%"
5. "Turn on bathroom lights"
6. "Turn on kitchen lights"
7. "Turn on coffee maker" (smart switch)
8. "Turn on living room TV"
9. "Set TV volume to 15"
```

**Result**: Gradual, pleasant wake-up with all amenities ready.

## Tips for Creating Scenarios

1. **Start Simple**: Begin with basic commands, then add custom controls
2. **Test Each Step**: Verify each command works before building complex routines
3. **Device Naming**: Use consistent, descriptive names for easy command recognition
4. **Custom Controls**: Use AI Discovery for device-specific features
5. **Sequential Execution**: Issue commands in logical order for best results
6. **Temperature Settings**: Adjust thermostat based on season and preference
7. **Lighting Levels**: Experiment to find comfortable brightness levels
8. **Volume Levels**: Test audio volumes for different activities

## Future Enhancements

While these scenarios currently require manual command execution, future versions of SmartThings-AI-Console may include:
- Saved scenario presets
- Scheduled automation
- Voice activation
- Conditional triggers
- Integration with SmartThings Routines

For now, custom controls via AI Command Discovery provide the best way to create reusable, one-click actions for your devices.
