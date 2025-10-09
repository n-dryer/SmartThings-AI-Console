# Security Policy

## Reporting a Vulnerability

We take the security of SmartThings AI Console seriously. If you believe you have found a security vulnerability, please report it to us responsibly.

### How to Report

**Please do NOT report security vulnerabilities through public GitHub issues.**

Instead, please report security vulnerabilities by:

1. **Opening a GitHub Security Advisory** in the repository (recommended)
2. **Contacting the maintainers** directly through a private channel
3. **Creating a private issue** if the above options are not available

### What to Include

When reporting a vulnerability, please include:

- **Description** of the vulnerability
- **Steps to reproduce** the issue
- **Potential impact** of the vulnerability
- **Suggested fix** (if you have one)
- **Your contact information** for follow-up questions

### Response Timeline

- **Initial Response**: We aim to acknowledge receipt within 48 hours
- **Status Updates**: We will provide updates on the investigation within 7 days
- **Resolution**: We will work to resolve confirmed vulnerabilities as quickly as possible

## Supported Versions

We currently support the latest version of SmartThings AI Console. Security updates will be applied to the main branch and released as new versions.

| Version | Supported          |
| ------- | ------------------ |
| latest  | :white_check_mark: |
| < 1.0   | :x:                |

## Security Best Practices

When using SmartThings AI Console:

### API Key Storage

**⚠️ Important Security Note**: 

This application stores API keys in browser local storage, which is **not secure for production environments**. 

- Do NOT use this application on shared or untrusted computers
- Do NOT use this application with production SmartThings accounts
- Consider this a development/personal use tool only

### Recommended Security Measures

1. **Use Personal Access Tokens with Minimal Scope**
   - Create SmartThings PATs with only the permissions you need
   - Regularly rotate your API keys
   - Revoke tokens when no longer needed

2. **Environment Variables**
   - Keep your `.env.local` file secure and never commit it to version control
   - Use different API keys for development and any shared demos

3. **Network Security**
   - Use HTTPS when accessing the application
   - Be cautious when using public Wi-Fi networks

4. **Browser Security**
   - Use a modern, up-to-date browser
   - Clear browser data when using shared computers
   - Use the "Clear All Keys" feature when done using the app on shared devices

## Known Security Considerations

### Local Storage

API keys are stored in browser local storage, which has the following limitations:

- **Accessible to browser extensions**: Malicious extensions can read local storage
- **No encryption**: Keys are stored in plain text
- **Persistent**: Keys remain until explicitly cleared
- **Same-origin only**: Only accessible by pages from the same domain

### Recommendations for Future Improvements

For production use, consider implementing:

- Server-side API key management
- OAuth 2.0 authentication flow
- Encrypted storage solutions
- Session-based authentication
- Token expiration and refresh mechanisms

## Disclosure Policy

When we receive a security vulnerability report:

1. We will confirm the receipt of your report
2. We will investigate and validate the vulnerability
3. We will develop and test a fix
4. We will release a patched version
5. We will publicly disclose the vulnerability after a fix is available
6. We will credit the reporter (unless they prefer to remain anonymous)

## Security Updates

Security updates will be announced through:

- GitHub Security Advisories
- Release notes in CHANGELOG.md
- GitHub releases

Subscribe to repository notifications to stay informed about security updates.

## Questions

If you have questions about this security policy, please open an issue or contact the maintainers.

---

Thank you for helping keep SmartThings AI Console and its users safe!
