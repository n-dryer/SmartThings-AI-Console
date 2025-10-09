# Screenshot and Demo Guide

This guide helps you add screenshots and demo videos to showcase the SmartThings-AI-Console in action.

## 📸 Recommended Screenshots

To complete the documentation, consider adding the following screenshots:

### 1. Main Console Interface
**File**: `assets/screenshots/main-console.png`

**What to capture**:
- Full application view showing device sidebar and console
- A few devices listed in the sidebar
- The chat console with a few commands and responses
- Example: "Turn on the living room light" with success response

**Where to add**: In README.md under "Screenshots and Demos" section

### 2. Natural Language Command in Action
**File**: `assets/screenshots/command-execution.png`

**What to capture**:
- Console showing a natural language command
- AI response with confirmation
- Generated command preview (if visible)
- Example commands:
  - "Set bedroom light to 50%"
  - "Turn on the Samsung TV"
  - "Set thermostat to 72 degrees"

### 3. AI Command Discovery Modal
**File**: `assets/screenshots/command-discovery-input.png`

**What to capture**:
- Command Discovery Modal open
- User input field with example: "Set picture mode to Movie"
- The "Generate Command" button visible

### 4. AI Generated Command Review
**File**: `assets/screenshots/command-discovery-review.png`

**What to capture**:
- Review stage of Command Discovery Modal
- Generated JSON command visible
- "Test Command" button visible
- Example generated command for TV picture mode

### 5. Custom Control Saved
**File**: `assets/screenshots/custom-controls.png`

**What to capture**:
- Device detail view
- Several custom control buttons visible
- Examples: "Movie Mode", "Game Mode", "Bass Boost"

### 6. Device Detail View
**File**: `assets/screenshots/device-detail.png`

**What to capture**:
- Full device detail page
- Device information section
- Available capabilities listed
- Custom controls section

### 7. Device List and Filtering
**File**: `assets/screenshots/device-management.png`

**What to capture**:
- Device sidebar with sort/filter options visible
- Various device types shown
- "Show Hidden" toggle visible

### 8. Settings Page
**File**: `assets/screenshots/settings.png`

**What to capture**:
- Settings page with API key input fields
- Validation status indicators
- Note: Blur or redact actual API keys

## 🎬 Recommended Demo Videos/GIFs

### 1. Creating a Custom Control
**File**: `assets/demos/create-custom-control.gif`

**What to demonstrate**:
1. Click on a device in the sidebar
2. Click "Create Custom Control" button
3. Type an action (e.g., "Set picture mode to Movie")
4. AI generates the command
5. Test the command (shows success)
6. Save with a label
7. Button appears in device view
8. Click the button to execute

**Duration**: 15-30 seconds

### 2. Multi-Device Command
**File**: `assets/demos/multi-device-command.gif`

**What to demonstrate**:
1. Type command "Turn off all lights"
2. AI processes the command
3. Shows success for multiple devices
4. List of affected devices displayed

**Duration**: 10-15 seconds

### 3. Natural Language Flow
**File**: `assets/demos/natural-language.gif`

**What to demonstrate**:
1. Type various natural language commands:
   - "Turn on the living room light"
   - "Set TV volume to 25"
   - "Dim bedroom light to 30%"
2. Show AI understanding and executing each
3. Display success confirmations

**Duration**: 20-30 seconds

## 📁 Recommended Directory Structure

Create an assets directory to store media:

```
SmartThings-AI-Console/
├── assets/
│   ├── screenshots/
│   │   ├── main-console.png
│   │   ├── command-execution.png
│   │   ├── command-discovery-input.png
│   │   ├── command-discovery-review.png
│   │   ├── custom-controls.png
│   │   ├── device-detail.png
│   │   ├── device-management.png
│   │   └── settings.png
│   └── demos/
│       ├── create-custom-control.gif
│       ├── multi-device-command.gif
│       └── natural-language.gif
├── examples/
├── README.md
└── ...
```

## 🔧 How to Capture Screenshots

### For Full Window Screenshots
1. Use your OS screenshot tool:
   - **Windows**: Windows + Shift + S
   - **Mac**: Command + Shift + 4
   - **Linux**: Print Screen or Shift + Print Screen

### For Specific Area
1. Use a screenshot tool that allows area selection
2. Focus on the relevant portion of the UI
3. Ensure text is readable

### Image Optimization
- Save screenshots as PNG for clarity
- Optimize file size (aim for < 500KB per image)
- Use tools like TinyPNG or ImageOptim

## 🎥 How to Create GIF Demos

### Recommended Tools
- **Windows**: ScreenToGif (free)
- **Mac**: Kap (free) or GifRocket
- **Linux**: Peek (free)
- **Web-based**: CloudApp, Loom (export as GIF)

### Recording Tips
1. Set window to a reasonable size (1280x720 or similar)
2. Slow down your actions for clarity
3. Keep GIFs under 30 seconds
4. Optimize file size (aim for < 5MB)
5. Test the GIF plays smoothly

### GIF Optimization
- Use online tools like ezgif.com
- Reduce colors if needed (256 colors is usually sufficient)
- Lower frame rate if needed (10-15 fps is often enough)

## 📝 Adding Screenshots to README

Once you have the screenshots, update the README.md:

### Replace the placeholder section:

```markdown
### Main Console Interface
> **Note**: Add screenshots of your running application here.
```

### With actual images:

```markdown
### Main Console Interface

![Main Console](assets/screenshots/main-console.png)
*The main console interface with device sidebar and natural language input*

![Command Execution](assets/screenshots/command-execution.png)
*Example of a natural language command being executed*
```

### For GIFs:

```markdown
### AI Command Discovery in Action

![Creating Custom Control](assets/demos/create-custom-control.gif)
*Creating a custom control using AI Command Discovery*
```

## 🎯 Example Captions

Use descriptive captions for each image:

- "Main console showing device list and command input"
- "AI generating a custom command for TV picture mode"
- "Testing a generated command before saving"
- "Custom control buttons in the device detail view"
- "Multiple devices controlled with a single natural language command"
- "Device list with sort and filter options"
- "Settings page for API key configuration"

## ✅ Checklist Before Publishing

- [ ] All screenshots are clear and readable
- [ ] API keys and sensitive information are redacted
- [ ] GIFs are optimized for file size
- [ ] All images have descriptive captions
- [ ] Images are properly linked in README.md
- [ ] Assets are committed to the repository
- [ ] Test that images display correctly in the README

## 🔗 Alternative: External Hosting

If you prefer not to commit large media files to the repository:

### Option 1: GitHub Issues
1. Create a GitHub issue in your repo
2. Drag and drop images/GIFs into a comment
3. GitHub hosts them and provides URLs
4. Use these URLs in your README

### Option 2: External CDN
- Use services like Imgur, Cloudinary, or similar
- Upload images/GIFs
- Use the provided URLs in your README

### Example with external URL:
```markdown
![Main Console](https://user-images.githubusercontent.com/xxx/main-console.png)
```

## 📊 Visual Quality Guidelines

### Screenshots
- **Resolution**: Minimum 1280x720
- **Format**: PNG (for clarity) or JPG (for smaller size)
- **Content**: Show realistic usage with sample data
- **Clarity**: Ensure text is readable at displayed size

### GIFs
- **Resolution**: 1280x720 or smaller
- **Frame Rate**: 10-15 fps is usually sufficient
- **Length**: 10-30 seconds per GIF
- **File Size**: Aim for < 5MB per GIF
- **Smoothness**: Optimize for smooth playback

## 🎨 Styling Tips

When capturing screenshots:

1. **Use realistic data**: Show actual device names and scenarios
2. **Clean state**: Clear any error messages unless demonstrating error handling
3. **Good lighting**: Ensure the dark theme is clearly visible
4. **Proper zoom**: Set browser zoom to 100% for consistency
5. **Focus**: Highlight the relevant portion of the UI

## 📖 Documentation Update Workflow

1. **Capture** screenshots and GIFs following this guide
2. **Optimize** file sizes as needed
3. **Organize** into the assets directory structure
4. **Update** README.md with image links and captions
5. **Commit** assets and README changes
6. **Verify** images display correctly on GitHub
7. **Update** this guide if you discover better practices

---

**Questions or suggestions for this guide?** Open an issue or submit a pull request!
