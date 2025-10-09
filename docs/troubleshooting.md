# Troubleshooting Guide

Common issues and their solutions for SmartThings AI Console.

## API Key Issues

### Gemini API Key Not Working

**Symptoms:**
- Error message: "Invalid Gemini API Key"
- Console commands not responding
- "Failed to generate command" errors

**Solutions:**

1. **Verify the API Key Format**
   - Ensure there are no spaces or quotes around the key
   - Check that the entire key was copied
   - API keys typically start with `AI...`

2. **Check API Key Status**
   - Visit [Google AI Studio](https://ai.google.dev/aistudio)
   - Verify the key hasn't been revoked or deleted
   - Check API quota and usage limits

3. **Restart the Application**
   - If using `.env.local`, restart the dev server:
     ```bash
     npm run dev
     ```
   - Clear browser cache if configured through Settings

4. **Regenerate the Key**
   - Create a new API key in Google AI Studio
   - Update your configuration
   - Test with a simple command

### SmartThings API Key Not Working

**Symptoms:**
- "Invalid API key" error in Settings
- No devices showing up
- "Failed to load devices" error

**Solutions:**

1. **Verify Token Scopes**
   - Token must have these permissions:
     - `devices` (read, execute)
     - `locations` (read)
   - Recreate the token with correct scopes if needed

2. **Check Token Expiration**
   - SmartThings tokens can expire
   - Create a new token if expired
   - Update in Settings page

3. **Test API Access**
   - Try accessing SmartThings API directly:
     ```bash
     curl -H "Authorization: Bearer YOUR_TOKEN" \
          https://api.smartthings.com/v1/devices
     ```

4. **Clear and Re-enter**
   - Clear the API key in Settings
   - Wait a moment
   - Re-enter and validate again

## Device Issues

### Devices Not Showing Up

**Symptoms:**
- Empty device list
- "No devices found" message
- Some devices missing

**Solutions:**

1. **Verify SmartThings Setup**
   - Check devices appear in SmartThings mobile app
   - Ensure devices are online and responding
   - Verify devices are associated with your account

2. **Check Device Filtering**
   - The app filters devices by supported capabilities
   - Check `config.ts` setting: `preFilterDevices`
   - Set to `false` to see all devices:
     ```typescript
     capabilities: {
       preFilterDevices: false,
     }
     ```

3. **Refresh Device List**
   - Reload the Devices page
   - Clear browser cache
   - Restart the application

4. **Check Console for Errors**
   - Open browser DevTools (F12)
   - Look for API errors in Console tab
   - Check Network tab for failed requests

### Device Not Responding to Commands

**Symptoms:**
- Command sent but device doesn't react
- "Command failed" error
- Device shows offline

**Solutions:**

1. **Verify Device Status**
   - Check if device is online in SmartThings app
   - Restart the device if offline
   - Check device power and connectivity

2. **Test in SmartThings App**
   - Try controlling device in native SmartThings app
   - If it doesn't work there, it's a SmartThings issue
   - Troubleshoot device in SmartThings first

3. **Check Capability Support**
   - Not all devices support all commands
   - Verify the device has the required capability
   - Try simpler commands (e.g., power on/off)

4. **API Token Permissions**
   - Ensure token has `execute` permission
   - Recreate token with correct scopes if needed

### Custom Control Not Working

**Symptoms:**
- Custom control button does nothing
- Error when using saved control
- Control worked before but stopped

**Solutions:**

1. **Test Command in Console**
   - Try the same command in the Console page
   - If it fails there, command needs updating
   - Recreate the custom control

2. **Check Device Status**
   - Verify device is online
   - Ensure device still supports the capability
   - Check if device firmware was updated

3. **Clear and Recreate**
   - Delete the custom control
   - Use Command Discovery to create it again
   - Test thoroughly before saving

4. **Inspect Command Details**
   - Open browser DevTools
   - Check Console for error messages
   - Verify command payload is valid

## AI/Natural Language Issues

### AI Not Understanding Commands

**Symptoms:**
- "I don't understand" responses
- Wrong device targeted
- Command misinterpreted

**Solutions:**

1. **Be More Specific**
   - Include device name exactly as it appears
   - Use location qualifiers: "living room", "bedroom"
   - Example: ❌ "turn on the light" → ✅ "turn on the living room main lights"

2. **Simplify Commands**
   - Break complex commands into steps
   - Use clear, direct language
   - Avoid ambiguous terms

3. **Check Device Names**
   - Rename devices in SmartThings app if needed
   - Use descriptive, unique names
   - Avoid special characters in names

4. **Provide Context**
   - Previous messages provide context
   - Start a new conversation if needed
   - Be explicit about which device

### Command Takes Too Long

**Symptoms:**
- Long wait for AI response
- Timeout errors
- Application seems frozen

**Solutions:**

1. **Check Internet Connection**
   - Verify stable internet connection
   - Test with a speed test
   - Try on a different network

2. **Adjust Timeout Settings**
   - Edit `config.ts`:
     ```typescript
     gemini: {
       timeoutMs: 60000, // Increase to 60 seconds
     }
     ```

3. **Simplify Commands**
   - Complex commands take longer to process
   - Break into multiple simpler commands
   - Use custom controls for complex actions

4. **Check API Status**
   - Verify Gemini API is operational
   - Check Google Cloud Status Dashboard
   - Try again during off-peak hours

## Installation & Setup Issues

### npm install Fails

**Symptoms:**
- Errors during `npm install`
- Missing dependencies
- Version conflicts

**Solutions:**

1. **Clear npm Cache**
   ```bash
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Update Node.js**
   ```bash
   node --version  # Should be v16 or higher
   ```
   - Download latest from [nodejs.org](https://nodejs.org/)
   - Or use [nvm](https://github.com/nvm-sh/nvm)

3. **Check for Permission Issues**
   ```bash
   sudo npm install  # On Linux/Mac (use with caution)
   ```
   - Or fix npm permissions: [Official guide](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally)

4. **Try Different Package Manager**
   ```bash
   yarn install
   # or
   pnpm install
   ```

### Build Fails

**Symptoms:**
- `npm run build` errors
- TypeScript compilation errors
- Vite build errors

**Solutions:**

1. **Check TypeScript Errors**
   ```bash
   npx tsc --noEmit
   ```
   - Fix any type errors shown
   - Update type definitions if needed

2. **Clear Build Cache**
   ```bash
   rm -rf dist .vite
   npm run build
   ```

3. **Update Dependencies**
   ```bash
   npm update
   npm run build
   ```

4. **Check for Syntax Errors**
   - Review recent code changes
   - Look for missing imports
   - Verify all files are saved

### Application Won't Start

**Symptoms:**
- `npm run dev` fails
- Blank page in browser
- Port already in use

**Solutions:**

1. **Port Already in Use**
   ```bash
   npm run dev -- --port 3000
   ```
   - Or kill process using port 5173:
     ```bash
     # Linux/Mac
     lsof -ti:5173 | xargs kill
     # Windows
     netstat -ano | findstr :5173
     taskkill /PID <PID> /F
     ```

2. **Check Browser Console**
   - Open DevTools (F12)
   - Look for JavaScript errors
   - Check Network tab for failed loads

3. **Clear Browser Cache**
   - Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
   - Clear site data in browser settings
   - Try incognito/private mode

4. **Verify .env.local**
   - Check file exists and is readable
   - Verify no syntax errors
   - Ensure no extra spaces around values

## Performance Issues

### Slow Loading

**Solutions:**
- Check internet connection speed
- Clear browser cache
- Reduce number of custom controls
- Close other browser tabs

### High Memory Usage

**Solutions:**
- Restart the application
- Clear browser cache and storage
- Use a different browser
- Close unused tabs

### Laggy UI

**Solutions:**
- Check CPU usage (Task Manager/Activity Monitor)
- Disable browser extensions
- Update browser to latest version
- Try a different browser (Chrome, Firefox, Edge)

## Browser-Specific Issues

### Works in Chrome but not Firefox

- Clear Firefox cache and cookies
- Check Firefox console for errors
- Disable Firefox tracking protection for the site
- Update Firefox to latest version

### Works Locally but not in Production

- Check environment variables are set
- Verify build completed successfully
- Check browser console for errors
- Ensure HTTPS is used for API calls

## Data & Storage Issues

### Lost Custom Controls

**Cause:** Browser local storage was cleared

**Prevention:**
- Export custom controls (feature to be added)
- Don't clear browser data for the site
- Use consistent browser profile

**Recovery:**
- Custom controls must be recreated
- Use Command Discovery to rebuild them

### Settings Not Persisting

**Solutions:**
- Check browser privacy settings
- Ensure cookies/local storage is allowed
- Don't use incognito/private mode for regular use
- Try a different browser

## Getting More Help

If you're still experiencing issues:

1. **Check GitHub Issues**
   - Search existing issues: [GitHub Issues](https://github.com/n-dryer/SmartThings-AI-Console/issues)
   - Someone may have had the same problem

2. **Create a New Issue**
   - Provide detailed information:
     - Error messages
     - Steps to reproduce
     - Browser and OS version
     - Console logs
   - Use issue templates if available

3. **Ask in Discussions**
   - General questions: [GitHub Discussions](https://github.com/n-dryer/SmartThings-AI-Console/discussions)
   - Community members may help

4. **Enable Debug Mode**
   - Open browser DevTools (F12)
   - Check Console tab for errors
   - Check Network tab for failed requests
   - Include this info when asking for help

## Additional Resources

- [Installation Guide](installation.md)
- [Configuration Guide](configuration.md)
- [Usage Guide](usage.md)
- [Documentation Home](index.md)
