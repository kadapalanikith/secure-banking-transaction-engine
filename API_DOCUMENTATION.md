# 📘 Backend Ledger — API Documentation

> Complete reference for all REST API endpoints.

**Base URL:** `http://localhost:3000/api`

---

## 📑 Table of Contents

- [Authentication](#authentication)
  - [Register](#post-authregister)
  - [Login](#post-authlogin)
  - [Logout](#post-authlogout)
- [Accounts](#accounts)
  - [Create Account](#post-accounts)
  - [Get User Accounts](#get-accounts)
  - [Get Account Balance](#get-accountsbalanceaccountid)
- [Transactions](#transactions)
  - [Create Transaction](#post-transactions)
  - [Create Initial Funds](#post-transactionssysteminitial-funds)
- [Health Check](#health-check)

---

## Authentication

All protected endpoints require a JWT token sent via:
- **Cookie**: `token=<JWT>`
- **Header**: `Authorization: Bearer <JWT>`

---

### POST `/auth/register`

Register a new user account.

**Access:** Public

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Success Response (201):**
```json
{
  "user": {
    "_id": "64a1b2c3d4e5f6a7b8c9d0e1",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

**Error Responses:**
| Status | Message |
|--------|---------|
| 422    | User already exists |
| 500    | Internal server error |

---

### POST `/auth/login`

Authenticate an existing user.

**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Success Response (200):**
```json
{
  "user": {
    "_id": "64a1b2c3d4e5f6a7b8c9d0e1",
    "email": "john@example.com",
    "name": "John Doe"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Error Responses:**
| Status | Message |
|--------|---------|
| 401    | User not found |
| 401    | Invalid credentials |
| 500    | Internal server error |

---

### POST `/auth/logout`

Logout the current user by blacklisting their JWT token.

**Access:** Public

**Success Response (200):**
```json
{
  "message": "User logout successfully"
}
```

---

## Accounts

### POST `/accounts/`

Create a new bank account for the authenticated user.

**Access:** Private 🔒

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Success Response (201):**
```json
{
  "account": {
    "_id": "64a1b2c3d4e5f6a7b8c9d0e2",
    "user": "64a1b2c3d4e5f6a7b8c9d0e1",
    "status": "ACTIVE",
    "currency": "INR",
    "createdAt": "2026-03-14T10:00:00.000Z",
    "updatedAt": "2026-03-14T10:00:00.000Z"
  }
}
```

---

### GET `/accounts/`

Get all accounts belonging to the authenticated user.

**Access:** Private 🔒

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Success Response (200):**
```json
{
  "account": [
    {
      "_id": "64a1b2c3d4e5f6a7b8c9d0e2",
      "user": "64a1b2c3d4e5f6a7b8c9d0e1",
      "status": "ACTIVE",
      "currency": "INR",
      "createdAt": "2026-03-14T10:00:00.000Z",
      "updatedAt": "2026-03-14T10:00:00.000Z"
    }
  ]
}
```

---

### GET `/accounts/balance/:accountId`

Get the balance for a specific account.

**Access:** Private 🔒

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**URL Parameters:**
| Param     | Type   | Description            |
|-----------|--------|------------------------|
| accountId | string | The account's ObjectId |

**Success Response (200):**
```json
{
  "accountId": "64a1b2c3d4e5f6a7b8c9d0e2",
  "balance": 5000
}
```

**Error Responses:**
| Status | Message |
|--------|---------|
| 404    | Account not found |
| 500    | Internal server error |

---

## Transactions

### POST `/transactions/`

Create a new peer-to-peer transaction between two accounts.

**Access:** Private 🔒

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Request Body:**
```json
{
  "fromAccount": "64a1b2c3d4e5f6a7b8c9d0e2",
  "toAccount": "64a1b2c3d4e5f6a7b8c9d0e3",
  "amount": 1000,
  "idempotencyKey": "unique-key-12345"
}
```

**Success Response (201):**
```json
{
  "message": "Transaction created successfully",
  "transaction": {
    "_id": "64a1b2c3d4e5f6a7b8c9d0e4",
    "fromAccount": "64a1b2c3d4e5f6a7b8c9d0e2",
    "toAccount": "64a1b2c3d4e5f6a7b8c9d0e3",
    "amount": 1000,
    "status": "COMPLETED",
    "idempotencyKey": "unique-key-12345",
    "createdAt": "2026-03-14T10:05:00.000Z",
    "updatedAt": "2026-03-14T10:05:15.000Z"
  }
}
```

**Error Responses:**
| Status | Message |
|--------|---------|
| 400    | Missing required fields |
| 400    | Insufficient balance |
| 400    | From or to account is not active |
| 404    | Invalid fromAccount or toAccount |
| 500    | Transaction failed and was rolled back |

**Idempotency:** If a transaction with the same `idempotencyKey` already exists:
| Status | Condition |
|--------|-----------|
| 200    | Transaction already COMPLETED |
| 202    | Transaction still PENDING |
| 400    | Transaction FAILED or REVERSED |

---

### POST `/transactions/system/initial-funds`

Create an initial funds transaction (system user only). Used to seed accounts with starting balance.

**Access:** Private 🔒 (System User Only)

**Headers:**
```
Authorization: Bearer <SYSTEM_USER_JWT_TOKEN>
```

**Request Body:**
```json
{
  "toAccount": "64a1b2c3d4e5f6a7b8c9d0e2",
  "amount": 10000,
  "idempotencyKey": "init-funds-12345"
}
```

**Success Response (201):**
```json
{
  "message": "Initial funds transaction created successfully",
  "transaction": {
    "_id": "64a1b2c3d4e5f6a7b8c9d0e5",
    "fromAccount": "64a1b2c3d4e5f6a7b8c9d0e6",
    "toAccount": "64a1b2c3d4e5f6a7b8c9d0e2",
    "amount": 10000,
    "status": "COMPLETED",
    "idempotencyKey": "init-funds-12345"
  }
}
```

---

## Health Check

### GET `/health`

Check if the API server is running.

**Access:** Public

**Success Response (200):**
```json
{
  "status": "ok",
  "timestamp": "2026-03-14T10:00:00.000Z"
}
```

---

## 🔐 Authentication Flow

```
1. POST /api/auth/register  →  Receive JWT token (set as cookie)
2. POST /api/auth/login     →  Receive JWT token (cookie + body)
3. Use token in subsequent requests:
   - Cookie: automatically sent
   - Header: Authorization: Bearer <token>
4. POST /api/auth/logout    →  Token is blacklisted
```

## 📝 Notes

- All timestamps are in **ISO 8601** format (UTC).
- The `idempotencyKey` ensures transactions are processed exactly once.
- Account balances are **derived from the ledger** (not stored directly) — this is the double-entry accounting pattern.
- Ledger entries are **immutable** — they cannot be updated or deleted after creation.
- Transaction emails are sent asynchronously and do not affect the API response.
