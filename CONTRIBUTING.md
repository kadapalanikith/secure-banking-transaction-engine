# Contributing to Backend Ledger

Thank you for considering contributing to **Backend Ledger**! We welcome contributions from the community.

## 🚀 Getting Started

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/kadapalanikith/secure-banking-transaction-engine.git
   cd secure-banking-transaction-engine
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Fill in your values in .env
   ```
5. **Start the development server**:
   ```bash
   npm run dev
   ```

## 📋 How to Contribute

### Reporting Bugs

- Open an issue on GitHub with a clear title and description.
- Include steps to reproduce the bug.
- Include the expected and actual behavior.
- Add relevant logs or screenshots if possible.

### Suggesting Enhancements

- Open an issue describing the enhancement.
- Explain why the enhancement would be useful.
- Include any relevant examples or mockups.

### Submitting Code Changes

1. Create a new branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Make your changes and commit with clear, descriptive messages:
   ```bash
   git commit -m "feat: add transaction history endpoint"
   ```
3. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
4. Open a **Pull Request** against the `main` branch.

## 📏 Code Style Guidelines

- Use **CommonJS** (`require`/`module.exports`) for module imports.
- Follow the existing file and folder naming conventions (`camelCase` for files).
- Add **JSDoc comments** to all exported functions.
- Use **async/await** for asynchronous operations.
- Always include **try/catch** blocks in controller functions.
- Keep controllers thin — delegate business logic to services.

## 🔀 Commit Message Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) standard:

| Prefix     | When to use                          |
|------------|--------------------------------------|
| `feat:`    | A new feature                        |
| `fix:`     | A bug fix                            |
| `docs:`    | Documentation changes                |
| `style:`   | Code style changes (formatting etc.) |
| `refactor:`| Code refactoring                     |
| `test:`    | Adding or updating tests             |
| `chore:`   | Maintenance tasks                    |

## 🏗️ Project Structure

```
backend-ledger/
├── server.js            # Application entry point
├── src/
│   ├── app.js           # Express app setup
│   ├── config/          # Database and app configuration
│   ├── controllers/     # Route handler functions
│   ├── middleware/       # Express middleware (auth, etc.)
│   ├── models/          # Mongoose schemas and models
│   ├── routes/          # Express route definitions
│   ├── services/        # Business logic and external services
│   └── utils/           # Helper functions and constants
```

## ⚠️ Important Notes

- **Never commit** `.env` files or any secrets.
- Make sure all existing functionality works after your changes.
- Test your changes locally before submitting a PR.

## 📜 License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).

---

Thank you for helping make Backend Ledger better! 🎉
