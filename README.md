<p align="center">
  <h1 align="center">🏦 Secure Banking Transaction Engine</h1>
  <p align="center">
    A production-grade Bank Transaction System API with double-entry ledger accounting.
    <br />
    <a href="API_DOCUMENTATION.md"><strong>Explore the API docs »</strong></a>
    <br />
  </p>
</p>

---

## 📖 About

**Secure Banking Transaction Engine** is a RESTful API that simulates a real-world banking transaction system. It implements a **double-entry accounting ledger** — the same pattern used by production financial systems — where every transaction creates exactly two ledger entries (a debit and a credit), ensuring that funds are always balanced.

The project is built as a portfolio-grade backend demonstrating clean architecture, secure authentication, idempotent transactions, and ACID-compliant database operations.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 **JWT Authentication** | Register, login, logout with token-based auth and blacklisting |
| 🏦 **Account Management** | Create accounts, list user accounts, check balances |
| 💸 **Peer-to-Peer Transfers** | Transfer funds between accounts with full validation |
| 📒 **Double-Entry Ledger** | Immutable, append-only ledger entries for audit integrity |
| 🔑 **Idempotent Transactions** | Prevent duplicate transactions using idempotency keys |
| ⚛️ **ACID Transactions** | MongoDB sessions ensure atomic, all-or-nothing operations |
| 📧 **Email Notifications** | Registration welcome emails and transaction alerts via Gmail OAuth2 |
| 🛡️ **System User Access** | Elevated permissions for initial fund seeding |
| ❤️ **Health Check** | Built-in endpoint for monitoring |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js v5** | Web framework |
| **MongoDB** | NoSQL database |
| **Mongoose** | ODM for MongoDB |
| **JWT** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **Nodemailer** | Email service (Gmail OAuth2) |
| **dotenv** | Environment variable management |

---

## 🏗️ Architecture Overview

```
secure-banking-transaction-engine/
├── server.js                    # Entry point — loads env, connects DB, starts server
├── package.json                 # Project metadata and dependencies
├── .env.example                 # Sample environment variables
├── .gitignore                   # Git ignore rules
├── LICENSE                      # MIT License
├── CONTRIBUTING.md              # Contribution guidelines
├── API_DOCUMENTATION.md         # Full API reference
│
└── src/
    ├── app.js                   # Express app setup, middleware, and route mounting
    │
    ├── config/
    │   └── db.js                # MongoDB connection handler
    │
    ├── controllers/
    │   ├── auth.controller.js       # Registration, login, logout logic
    │   ├── account.controller.js    # Account CRUD operations
    │   └── transaction.controller.js # Transaction processing with sessions
    │
    ├── middleware/
    │   └── auth.middleware.js   # JWT validation and system user checks
    │
    ├── models/
    │   ├── user.model.js        # User schema with password hashing
    │   ├── account.model.js     # Account schema with balance computation
    │   ├── transaction.model.js # Transaction schema with status lifecycle
    │   ├── ledger.model.js      # Immutable ledger entry schema
    │   └── blackList.model.js   # Token blacklist with TTL auto-expiry
    │
    ├── routes/
    │   ├── auth.routes.js       # /api/auth/* endpoints
    │   ├── account.routes.js    # /api/accounts/* endpoints
    │   └── transaction.routes.js # /api/transactions/* endpoints
    │
    ├── services/
    │   └── email.service.js     # Nodemailer email functions
    │
    └── utils/
        └── constants.js         # Application-wide constants
```

---

## 📡 API Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/api/auth/register` | Register a new user | Public |
| `POST` | `/api/auth/login` | Login a user | Public |
| `POST` | `/api/auth/logout` | Logout (blacklist token) | Public |
| `POST` | `/api/accounts/` | Create a new account | 🔒 Auth |
| `GET`  | `/api/accounts/` | List user's accounts | 🔒 Auth |
| `GET`  | `/api/accounts/balance/:accountId` | Get account balance | 🔒 Auth |
| `POST` | `/api/transactions/` | Create a transaction | 🔒 Auth |
| `POST` | `/api/transactions/system/initial-funds` | Seed initial funds | 🔒 System |
| `GET`  | `/api/health` | Health check | Public |

> 📘 See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for complete request/response examples.

---

## 🚀 Installation

### Prerequisites

- **Node.js** v18 or higher
- **MongoDB** (Atlas or local instance)
- **npm** v9 or higher

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kadapalanikith/secure-banking-transaction-engine.git
   cd secure-banking-transaction-engine
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your actual values.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Start in production mode:**
   ```bash
   npm start
   ```

---

## ⚙️ Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `JWT_SECRET` | Secret key for signing JWTs | `your_secure_random_string` |
| `EMAIL_USER` | Gmail address for sending emails | `you@gmail.com` |
| `CLIENT_ID` | Google OAuth2 Client ID | `168879...apps.googleusercontent.com` |
| `CLIENT_SECRET` | Google OAuth2 Client Secret | `GOCSPX-...` |
| `REFRESH_TOKEN` | Google OAuth2 Refresh Token | `1//04T7...` |

---

## 📬 Sample API Requests

### Register a User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepass123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepass123"
  }'
```

### Create an Account
```bash
curl -X POST http://localhost:3000/api/accounts/ \
  -H "Authorization: Bearer <JWT_TOKEN>"
```

### Get Account Balance
```bash
curl http://localhost:3000/api/accounts/balance/<ACCOUNT_ID> \
  -H "Authorization: Bearer <JWT_TOKEN>"
```

### Create a Transaction
```bash
curl -X POST http://localhost:3000/api/transactions/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -d '{
    "fromAccount": "<FROM_ACCOUNT_ID>",
    "toAccount": "<TO_ACCOUNT_ID>",
    "amount": 1000,
    "idempotencyKey": "txn-unique-key-001"
  }'
```

### Health Check
```bash
curl http://localhost:3000/api/health
```

---

## 🔮 Future Improvements

- [ ] Add **rate limiting** to prevent abuse
- [ ] Implement **transaction history** endpoint with pagination
- [ ] Add **role-based access control** (RBAC) beyond system user
- [ ] Implement **account freezing/closing** endpoints
- [ ] Add **request validation** middleware (e.g., Joi or Zod)
- [ ] Write **unit and integration tests** (Jest + Supertest)
- [ ] Add **Swagger/OpenAPI** documentation
- [ ] Implement **webhook notifications** for real-time events
- [ ] Add **currency conversion** support
- [ ] Set up **CI/CD pipeline** (GitHub Actions)
- [ ] Add **Docker** support for containerized deployment
- [ ] Implement **refresh token rotation** for enhanced security

---

## ⚠️ Known Issues

| Issue | Explanation |
|-------|-------------|
| `invalid_grant: Token has been expired or revoked` | This is **NOT a code bug**. The Gmail OAuth2 refresh token used for sending emails has expired. Google OAuth2 refresh tokens expire when they are unused for 6 months, when the user changes their password, or when the token is manually revoked. To fix this, regenerate the refresh token from the [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials, and update the `REFRESH_TOKEN` value in your `.env` file. The email service code itself is fully functional. |

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ by <strong>Ankara Messi Reddy</strong>
</p>
