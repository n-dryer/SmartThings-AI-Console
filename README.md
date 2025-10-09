<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1U7HjIqZv8-Mx93UhIma-z8mywSupuOZo

## Run Locally

**Prerequisites:**  Node.js (v16 or higher recommended)

### Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   
   Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
   
   **Where to get API keys:**
   - **Gemini API Key**: Get it from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - **SmartThings PAT**: You'll configure this in the app's Settings page. Get it from [SmartThings Account Tokens](https://account.smartthings.com/tokens)

3. **Run the app:**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:3000`

4. **Configure SmartThings API Key:**
   - Open the application in your browser
   - Navigate to the Settings page
   - Enter your SmartThings Personal Access Token (PAT)
   - The app will validate and store it securely in your browser

### Environment Variables

This application uses the following environment variables:

| Variable | Required | Description | Where to Get |
|----------|----------|-------------|--------------|
| `GEMINI_API_KEY` | Yes | Google Gemini API key for AI processing | [AI Studio](https://aistudio.google.com/app/apikey) |

**Note**: The SmartThings API key is configured through the application's Settings page and stored in browser localStorage, not in environment variables.

### Security Considerations

⚠️ **Important**: Never commit your `.env.local` file or expose your API keys publicly. See [SECURITY.md](SECURITY.md) for detailed security best practices and recommendations.
