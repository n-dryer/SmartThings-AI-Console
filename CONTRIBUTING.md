# Contributing to SmartThings AI Console

Thank you for your interest in contributing to SmartThings AI Console! This document provides guidelines for contributing to the project.

## Getting Started

1. **Fork the repository** and clone it locally
2. **Install dependencies**: `npm install`
3. **Set up your environment**:
   - Create a `.env.local` file with your `GEMINI_API_KEY`
   - Configure your SmartThings Personal Access Token (PAT)
4. **Run the development server**: `npm run dev`

## Development Workflow

### Making Changes

1. Create a new branch for your feature or bug fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
   or
   ```bash
   git checkout -b fix/your-bug-fix
   ```

2. Make your changes following the coding standards below
3. Test your changes thoroughly
4. Commit your changes with clear, descriptive messages

### Coding Standards

- **TypeScript**: Use TypeScript for all new code
- **Code Style**: Follow existing code formatting and conventions
- **Components**: Use React functional components with hooks
- **Naming**: Use descriptive variable and function names
- **Comments**: Add comments for complex logic, but prefer self-documenting code

### Commit Messages

Write clear, concise commit messages that describe what changed and why:

```
feat: add support for device groups
fix: resolve API key validation issue
docs: update installation instructions
refactor: simplify command discovery logic
```

Use conventional commit prefixes:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `refactor:` for code refactoring
- `test:` for adding or updating tests
- `chore:` for maintenance tasks

## Submitting Changes

1. **Push your changes** to your fork:
   ```bash
   git push origin your-branch-name
   ```

2. **Open a Pull Request** with:
   - Clear title describing the change
   - Detailed description of what changed and why
   - Screenshots for UI changes
   - Reference to related issues (e.g., "Closes #123")

3. **Address feedback**: Be responsive to review comments and update your PR as needed

## Testing

Before submitting a PR:
- Test your changes in the development environment
- Verify that existing functionality still works
- Test edge cases and error scenarios
- Ensure the app builds successfully: `npm run build`

## Reporting Bugs

When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details (browser, Node.js version, etc.)
- Screenshots or error messages if applicable

Use the bug report issue template when available.

## Requesting Features

When requesting features:
- Describe the feature and its benefits
- Explain the use case
- Consider how it fits with existing functionality
- Be open to alternative solutions

Use the feature request issue template when available.

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md) to keep our community welcoming and respectful.

## Questions?

If you have questions about contributing, feel free to:
- Open an issue with your question
- Reach out to the maintainers
- Check existing issues and PRs for similar discussions

## License

By contributing to SmartThings AI Console, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to SmartThings AI Console! 🎉
