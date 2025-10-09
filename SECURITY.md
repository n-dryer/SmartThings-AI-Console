# Security Policy

## Environment Variables and API Keys

This application requires two API keys to function:

### 1. Gemini API Key
- **Purpose**: Powers AI-driven natural language command processing
- **Storage**: Configured via `.env.local` file (server-side for Vite build process)
- **How to obtain**: Visit [Google AI Studio](https://aistudio.google.com/app/apikey)

### 2. SmartThings Personal Access Token (PAT)
- **Purpose**: Authenticates with SmartThings API to control devices
- **Storage**: Stored in browser's localStorage (client-side only)
- **How to obtain**: Visit [SmartThings Account Tokens](https://account.smartthings.com/tokens)

## Security Best Practices

### Protecting Your API Keys

1. **Never commit `.env.local` to version control**
   - The `.gitignore` file is configured to exclude `*.local` files
   - Only commit `.env.example` with placeholder values

2. **Keep your API keys private**
   - Do not share your API keys in public repositories, forums, or screenshots
   - Rotate keys immediately if they are accidentally exposed

3. **Use environment-specific keys**
   - Use different API keys for development and production environments
   - Never use production keys in development

### Browser Storage Security Warning

⚠️ **Important**: This application stores API keys in browser localStorage for convenience during development and personal use. This approach has security implications:

- **localStorage is not encrypted** - Keys are stored in plain text
- **Accessible via JavaScript** - Any script running on the page can access the keys
- **Vulnerable to XSS attacks** - Cross-site scripting could expose your keys
- **Not suitable for shared computers** - Anyone with access to your browser can view the keys

### Recommendations for Production Use

If you plan to deploy this application for production use, consider these security enhancements:

1. **Backend API Proxy**: Create a server-side proxy to handle API calls
   - Store API keys securely on the server (environment variables)
   - Client makes requests to your backend, which forwards to SmartThings/Gemini
   - This keeps sensitive keys off the client entirely

2. **Authentication & Authorization**: Implement proper user authentication
   - Use OAuth or similar authentication mechanisms
   - Associate API keys with authenticated user accounts
   - Store keys securely in a database with encryption

3. **Token Rotation**: Regularly rotate your API keys
   - SmartThings allows creating multiple tokens with different permissions
   - Set up a schedule to refresh tokens periodically

4. **Principle of Least Privilege**: 
   - Only grant the minimum required permissions to your SmartThings PAT
   - Limit API key scopes to only what's necessary for the application

## Reporting Security Vulnerabilities

If you discover a security vulnerability in this project, please report it by:

1. **Do not** create a public GitHub issue
2. Contact the repository maintainers directly
3. Provide detailed information about the vulnerability
4. Allow reasonable time for the issue to be addressed before public disclosure

## Additional Resources

- [SmartThings API Documentation](https://developer.smartthings.com/docs/api/public)
- [Google Gemini API Documentation](https://ai.google.dev/docs)
- [OWASP Web Application Security](https://owasp.org/www-project-web-security-testing-guide/)
