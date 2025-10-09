# Configuration Guide

This guide covers the configuration options available in SmartThings AI Console.

## API Key Configuration

### Gemini API Key

The Gemini API key can be configured in two ways:

#### Option 1: Environment Variable (Recommended)

Add to `.env.local`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

**Pros:**
- More secure (not stored in browser)
- Suitable for development environments
- Easy to manage across different environments

**Cons:**
- Requires server restart when changed
- Not available in production client-side builds

#### Option 2: Application Settings Page

Configure through the Settings page in the application UI.

**Pros:**
- Can be changed without restarting
- Works in all deployment scenarios

**Cons:**
- Stored in browser's local storage
- Less secure (accessible via browser dev tools)

### SmartThings Personal Access Token

Configure through the Settings page:

1. Navigate to Settings (gear icon)
2. Enter your SmartThings Personal Access Token
3. Click "Validate" to test the connection
4. Click "Save" to store the key

**Security Note:** The token is stored in browser's local storage. Do not use this application on shared or untrusted computers.

## Application Configuration

### config.ts

The main application configuration is in `config.ts`:

```typescript
export const config = {
  gemini: {
    model: 'gemini-2.5-flash',           // Gemini model to use
    discoveryModel: 'gemini-2.5-flash',  // Model for command discovery
    maxRetries: 3,                        // Maximum retry attempts
    timeoutMs: 30000,                     // Request timeout in milliseconds
  },
  capabilities: {
    preFilterDevices: true,               // Filter devices by supported capabilities
    cacheSchemas: true,                   // Cache capability schemas
  }
} as const;
```

### Configuration Options

#### Gemini Settings

- **model**: The Gemini model used for main AI interactions
  - Options: `gemini-2.5-flash`, `gemini-1.5-pro`, etc.
  - Recommendation: Use `gemini-2.5-flash` for balance of speed and quality

- **discoveryModel**: Model used for discovering device commands
  - Can be the same as `model` or different for optimization
  
- **maxRetries**: Number of times to retry failed API calls
  - Default: 3
  - Increase for unreliable networks

- **timeoutMs**: Request timeout in milliseconds
  - Default: 30000 (30 seconds)
  - Increase for complex commands or slow connections

#### Capability Settings

- **preFilterDevices**: Filter devices based on supported capabilities
  - `true`: Only show devices with known capabilities (recommended)
  - `false`: Show all devices

- **cacheSchemas**: Cache capability schemas to reduce API calls
  - `true`: Cache schemas in memory (recommended)
  - `false`: Fetch schemas on every request

## Device Type Configuration

The application automatically categorizes devices based on their capabilities. The mapping is defined in the codebase and supports:

- TVs
- Lights
- Speakers
- Thermostats
- Other devices

## UI Customization

### Color Theme

The color theme is defined in `index.html` CSS variables:

```css
:root {
  --bg-primary: #0a192f;      /* Primary background (dark navy) */
  --bg-panel: #112240;        /* Panel background */
  --text-primary: #f7f3e3;    /* Primary text (cream) */
  --text-muted: #8892b0;      /* Muted text */
  --accent-primary: #38bdf8;  /* Accent color (blue) */
}
```

### Tailwind Configuration

Extend Tailwind configuration in `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'dark-navy': 'var(--bg-primary)',
        'panel-navy': 'var(--bg-panel)',
        'text-cream': 'var(--text-primary)',
        'muted': 'var(--text-muted)',
        'accent-blue': 'var(--accent-primary)',
      }
    },
  },
}
```

## Advanced Configuration

### Custom Device Capabilities

To add support for new device capabilities:

1. Update the device type detection logic
2. Add capability schemas if needed
3. Update the UI components for new device types

### Command Discovery Customization

The AI command discovery uses prompts and schemas defined in the codebase. Advanced users can modify:

- Command generation prompts
- Capability schema definitions
- Validation rules

## Environment-Specific Configuration

### Development

```env
# .env.local
GEMINI_API_KEY=your_dev_key
NODE_ENV=development
```

### Production

For production deployments:
- Use environment variables through your hosting platform
- Consider using a backend proxy for API keys
- Implement proper authentication
- Use HTTPS for all connections

## Storage Configuration

The application uses browser's local storage for:
- API keys
- Custom device controls
- User preferences

**Important:** Local storage is cleared when:
- Browser cache is cleared
- User clears site data
- Incognito/private browsing session ends

## Best Practices

1. **Never commit API keys** to version control
2. **Use environment variables** for sensitive configuration
3. **Test configuration changes** in development first
4. **Keep API keys secure** and rotate them regularly
5. **Use different keys** for development and production

## Troubleshooting Configuration

### API Keys Not Working

- Verify keys are correctly formatted (no extra spaces or quotes)
- Check that environment variables are loaded (restart server after changes)
- Validate keys using the Settings page

### Device Discovery Issues

- Ensure SmartThings token has correct scopes
- Verify devices are properly set up in SmartThings app
- Check `preFilterDevices` setting if devices aren't appearing

### Performance Issues

- Reduce `timeoutMs` if requests are too slow
- Enable `cacheSchemas` to reduce API calls
- Use `gemini-2.5-flash` for faster responses

## Next Steps

- Learn how to use the console in the [Usage Guide](usage.md)
- Troubleshoot issues in the [Troubleshooting Guide](troubleshooting.md)
- Return to [Documentation Home](index.md)
