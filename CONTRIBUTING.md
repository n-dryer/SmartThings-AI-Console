# Contributing to SmartThings AI Console

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR-USERNAME/SmartThings-AI-Console.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development Workflow

### Before Committing

Run these commands to ensure code quality:

```bash
# Check code formatting
npm run format:check

# Format code automatically
npm run format

# Run linter
npm run lint

# Fix linting issues automatically
npm run lint:fix

# Type check
npm run type-check

# Build the project
npm run build
```

### Commit Guidelines

We use conventional commits. Your commit messages should follow this format:

```
type(scope): description

[optional body]
[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `ci`: CI/CD changes

Examples:
- `feat(devices): add support for light color temperature`
- `fix(api): handle API timeout errors`
- `docs(readme): update installation instructions`

## Pull Request Process

1. Update documentation if needed
2. Ensure all tests pass and code is properly formatted
3. Update the README.md if you've added new features
4. Create a pull request with a clear description of changes
5. Wait for review and address any feedback

## Code Quality Standards

All pull requests must pass:
- ✅ ESLint checks
- ✅ Prettier formatting
- ✅ TypeScript type checking
- ✅ Build process

These checks run automatically via GitHub Actions on every pull request.

## Questions?

Feel free to open an issue for any questions or concerns.
