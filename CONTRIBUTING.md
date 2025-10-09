# Contributing to SmartThings AI Console

Thank you for your interest in contributing to SmartThings AI Console! This document provides guidelines and instructions for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)
- [Community](#community)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for everyone. We expect all contributors to:

- Be respectful and considerate in interactions
- Welcome newcomers and help them get started
- Focus on what's best for the community
- Show empathy towards other community members

### Unacceptable Behavior

- Harassment, discrimination, or offensive comments
- Trolling or deliberate intimidation
- Publishing others' private information
- Any conduct that could be considered inappropriate in a professional setting

## Getting Started

1. **Fork the Repository**
   - Click the "Fork" button in the top-right corner
   - Clone your fork locally:
     ```bash
     git clone https://github.com/YOUR_USERNAME/SmartThings-AI-Console.git
     cd SmartThings-AI-Console
     ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set Up Environment**
   - Copy `.env.local.example` to `.env.local` (if it exists)
   - Add your API keys for testing
   - See [Installation Guide](docs/installation.md) for details

4. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

## How to Contribute

### Types of Contributions

We welcome various types of contributions:

- 🐛 **Bug Fixes** - Fix issues and improve stability
- ✨ **New Features** - Add new functionality
- 📚 **Documentation** - Improve or add documentation
- 🎨 **UI/UX** - Enhance user interface and experience
- ⚡ **Performance** - Optimize code and improve speed
- ✅ **Tests** - Add or improve test coverage
- 🔧 **Refactoring** - Improve code quality

### Areas We Need Help With

- Adding support for more SmartThings device types
- Improving AI command interpretation
- Creating more comprehensive documentation
- Adding automated tests
- Enhancing accessibility
- Mobile responsiveness improvements
- Error handling and user feedback

## Development Setup

### Prerequisites

- Node.js v16 or higher
- npm or yarn
- Git
- A code editor (VS Code recommended)

### Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Project Structure

```
SmartThings-AI-Console/
├── components/          # React components
│   ├── icons/          # Icon components
│   └── ...
├── services/           # API and service layers
├── utils/              # Utility functions
├── hooks/              # React hooks
├── types.ts            # TypeScript type definitions
├── schemas.ts          # Zod schemas
├── config.ts           # Application configuration
├── constants.ts        # Constants
└── docs/               # Documentation
```

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define proper types (avoid `any` when possible)
- Use interfaces for object shapes
- Export types that may be reused

Example:
```typescript
interface Device {
  id: string;
  name: string;
  type: DeviceType;
}

export const getDevice = async (id: string): Promise<Device> => {
  // Implementation
};
```

### React

- Use functional components with hooks
- Follow React best practices
- Keep components focused and single-purpose
- Use descriptive component and prop names

Example:
```tsx
interface DeviceCardProps {
  device: Device;
  onSelect: (device: Device) => void;
}

export const DeviceCard: React.FC<DeviceCardProps> = ({ 
  device, 
  onSelect 
}) => {
  // Implementation
};
```

### Styling

- Use Tailwind CSS for styling
- Follow existing color scheme (defined in `index.html`)
- Keep styles consistent with existing components
- Use semantic class names

Example:
```tsx
<button className="px-4 py-2 bg-accent-blue hover:bg-opacity-80 text-dark-navy font-semibold rounded-md transition-colors">
  Click Me
</button>
```

### Code Organization

- Keep files focused and reasonably sized
- Group related functionality
- Use meaningful file and folder names
- Follow existing project structure

### Comments

- Write self-documenting code when possible
- Add comments for complex logic
- Document functions with JSDoc when appropriate
- Explain "why" not "what" in comments

Example:
```typescript
/**
 * Discovers device commands using AI based on user description
 * @param device - The SmartThings device
 * @param description - Natural language description of desired action
 * @returns Generated command steps
 */
export const discoverCommand = async (
  device: Device, 
  description: string
): Promise<CommandStep[]> => {
  // Implementation
};
```

## Commit Guidelines

### Commit Message Format

Use conventional commits format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```
feat(devices): add support for door locks

- Add door lock device type
- Implement lock/unlock commands
- Update UI for door lock controls

Closes #123
```

```
fix(console): resolve command timeout issue

Increased timeout from 30s to 60s for complex commands
```

```
docs(readme): update installation instructions

Added troubleshooting section for common npm install issues
```

## Pull Request Process

### Before Submitting

1. **Test Your Changes**
   - Run the application locally
   - Test all affected functionality
   - Ensure no new errors in console

2. **Check Code Quality**
   - No TypeScript errors: `npx tsc --noEmit`
   - Code follows project style
   - Remove console.logs and debug code

3. **Update Documentation**
   - Update relevant documentation
   - Add JSDoc comments for new functions
   - Update README if needed

4. **Commit Your Changes**
   - Follow commit message guidelines
   - Make atomic commits (one logical change per commit)
   - Reference related issues

### Submitting a Pull Request

1. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your fork and branch
   - Fill out the PR template

3. **PR Description Should Include**
   - What changes were made
   - Why the changes were necessary
   - How to test the changes
   - Screenshots (for UI changes)
   - Related issue numbers

### PR Template Example

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Testing
How to test these changes

## Screenshots (if applicable)
Add screenshots here

## Related Issues
Closes #123
```

### Review Process

- Maintainers will review your PR
- Address feedback and requested changes
- Be patient and respectful
- Once approved, it will be merged

## Reporting Bugs

### Before Reporting

1. Check existing issues to avoid duplicates
2. Test on the latest version
3. Gather relevant information

### Bug Report Should Include

- Clear, descriptive title
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots/error messages
- Environment details:
  - Browser and version
  - Operating system
  - Node.js version (if applicable)

### Bug Report Template

```markdown
## Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Screenshots
Add screenshots if applicable

## Environment
- Browser: Chrome 120
- OS: Windows 11
- Node.js: v18.17.0
```

## Suggesting Features

### Feature Request Guidelines

- Check if feature already exists or is planned
- Explain the use case
- Describe the expected behavior
- Consider implementation complexity

### Feature Request Template

```markdown
## Feature Description
Clear description of the feature

## Use Case
Why this feature is needed

## Proposed Solution
How you envision it working

## Alternatives Considered
Other approaches you've thought about

## Additional Context
Any other relevant information
```

## Community

### Get Help

- **GitHub Discussions**: Ask questions and share ideas
- **GitHub Issues**: Report bugs and request features
- **Documentation**: Check the [docs](docs/) folder

### Stay Updated

- Watch the repository for updates
- Follow the project on GitHub
- Participate in discussions

### Recognition

Contributors will be:
- Listed in the project contributors
- Mentioned in release notes for significant contributions
- Given credit in relevant documentation

## Questions?

If you have questions about contributing:
- Open a discussion on GitHub
- Check existing documentation
- Reach out to maintainers

Thank you for contributing to SmartThings AI Console! 🎉
