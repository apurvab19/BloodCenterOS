# BloodCenterOS

A full-stack blood center management system for managing donors, screenings, collections, testing, inventory, hospital requests, billing, and reporting.

---

## Tech Stack

| Layer      | Technology                              | Version  |
|------------|-----------------------------------------|----------|
| Frontend   | React + Vite                            | 19 / 8   |
| Routing    | React Router DOM                        | 7        |
| HTTP       | Axios                                   | 1.x      |
| Icons      | Lucide React                            | 1.x      |
| Backend    | ASP.NET Core Web API                    | .NET 10  |
| ORM        | Dapper                                  | 2.1      |
| Auth       | JWT Bearer                              | 9.0      |
| Database   | SQL Server Express                      | —        |
| API Docs   | Swagger / Swashbuckle                   | 10.x     |

---

## Project Structure

```
BloodCenterOS/
├── Backend/                        ← ASP.NET Core Web API
│   ├── Controllers/                ← HTTP endpoints (one file per module)
│   ├── Services/                   ← Business logic (one file per module)
│   ├── Models/                     ← C# classes mapped to DB tables
│   ├── Data/
│   │   └── DbHelper.cs             ← Dapper connection factory (singleton)
│   ├── appsettings.json            ← Connection string + JWT config
│   └── Program.cs                  ← Service registration + middleware pipeline
│
├── Frontend/
│   └── src/
│       ├── api/
│       │   └── axiosConfig.js      ← Base Axios instance with JWT interceptor
│       ├── services/               ← API call functions (one file per module)
│       ├── pages/                  ← Route-level page components
│       ├── components/
│       │   ├── ui/                 ← Reusable UI (Button, Table, Badge, Input…)
│       │   ├── layout/             ← Sidebar, TopBar, AppLayout
│       │   └── forms/              ← Shared form components per module
│       └── App.jsx                 ← Route definitions
│
├── Database/
│   ├── BloodCenterDB_v1.0.sql      ← Full schema (run first)
│   └── StoredProcedures/
│       ├── sp_User_CRUD.sql
│       ├── sp_Donor_CRUD.sql
│       ├── sp_Screening_CRUD.sql
│       └── sp_Dashboard_Stats.sql
│
├── dev-guide.md                    ← Module build workflow + patterns
├── documentation.md                ← Full feature and page reference
└── README.md
```

---

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/)
- SQL Server Express (instance name `.\SQLEXPRESS`)
- SSMS or any SQL client

---

## Database Setup

1. Open SSMS and connect to `.\SQLEXPRESS`.
2. Run the full schema script:
   ```
   Database/BloodCenterDB_v1.0.sql
   ```
3. Run all stored procedures in `Database/StoredProcedures/` (order doesn't matter).

---

## Backend Setup

```bash
cd Backend
dotnet restore
dotnet run
```

Runs on `http://localhost:5036`.  
Swagger UI: `http://localhost:5036/swagger`

**appsettings.json** — update before running:

```json
"ConnectionStrings": {
  "DefaultConnection": "Data Source=.\\SQLEXPRESS;Database=BloodCenterDB;Integrated Security=True;Encrypt=True;TrustServerCertificate=True;"
},
"Jwt": {
  "Key": "your-secret-key-min-32-chars",
  "Issuer": "BloodCenterOS",
  "Audience": "BloodCenterOS"
}
```

---

## Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

Runs on `http://localhost:5173`. API calls are proxied to the backend via `vite.config.js`:

```js
proxy: {
  '/api': {
    target: 'http://localhost:5036',
    changeOrigin: true,
    secure: false,
  }
}
```

---

## First Login

The `/api/auth/register` endpoint creates the initial admin user (dev only — remove before production).

Call it via Swagger or any HTTP client:

```json
POST /api/auth/register
{
  "userName": "admin",
  "password": "Admin@123",
  "displayName": "Administrator",
  "centerId": 1
}
```

Then log in at `http://localhost:5173/login`.

> If you need to reset a forgotten password, see [Password Reset](#password-reset) below.

---

## Password Reset

Passwords are stored as `SHA256(password + salt)`. To reset directly in SQL:

```sql
-- Resets password to: Admin@123
UPDATE UserMaster
SET
    PasswordHash = 'Yzbt/cCU4VtR7CpSadaSnJp0syru0ILKPOWsZBqMCLY=',
    PasswordSalt = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=',
    IsLocked     = 0
WHERE UserName = 'admin';
```

---

## Authentication Flow

```
POST /api/auth/login  { userName, password }
        ↓
AuthService verifies password (SHA256 + salt)
        ↓
Returns JWT token (8-hour expiry)
        ↓
Frontend stores token in localStorage
        ↓
Every request sends: Authorization: Bearer <token>
        ↓
401 response → automatic redirect to /login
```

JWT claims: `UserId`, `UserName`, `centerId`, `displayName`

---

## API Endpoints

| Method | Route                          | Description              | Auth |
|--------|--------------------------------|--------------------------|------|
| POST   | `/api/auth/login`              | Login                    | No   |
| POST   | `/api/auth/register`           | Create user (dev only)   | No   |
| GET    | `/api/donor`                   | List all donors          | Yes  |
| GET    | `/api/donor/{id}`              | Get donor by ID          | Yes  |
| GET    | `/api/donor/search?q=`         | Search donors            | Yes  |
| POST   | `/api/donor`                   | Register donor           | Yes  |
| PUT    | `/api/donor/{id}`              | Update donor             | Yes  |
| DELETE | `/api/donor/{id}`              | Delete donor             | Yes  |
| GET    | `/api/screening`               | List screenings          | Yes  |
| POST   | `/api/screening`               | Add screening record     | Yes  |
| GET    | `/api/dashboard/stats`         | Dashboard stat cards     | Yes  |
| GET    | `/api/dashboard/recent-donors` | Recently registered      | Yes  |

---

## Stored Procedure Pattern

All database operations go through stored procedures with an `@Action` parameter:

```sql
EXEC sp_Donor_CRUD @Action = 'GETALL', @CenterId = 1
EXEC sp_Donor_CRUD @Action = 'INSERT', @FirstName = 'John', ...
EXEC sp_Donor_CRUD @Action = 'UPDATE', @DonorId = 5, ...
EXEC sp_Donor_CRUD @Action = 'DELETE', @DonorId = 5
```

Available SPs:

| Stored Procedure      | Actions                                      |
|-----------------------|----------------------------------------------|
| `sp_User_CRUD`        | INSERT, GETALL, GETBYID, LOGIN, UPDATE, DELETE |
| `sp_Donor_CRUD`       | INSERT, GETALL, GETBYID, SEARCH, UPDATE, DELETE |
| `sp_Screening_CRUD`   | INSERT, GETALL, GETBYID, UPDATE              |
| `sp_Dashboard_Stats`  | (single query, no action parameter)          |

---

## Modules

| Module            | Backend | Frontend | Route          | Status        |
|-------------------|---------|----------|----------------|---------------|
| Auth / Login      | ✅      | ✅       | `/login`       | Live          |
| Dashboard         | ✅      | ✅       | `/`            | Live          |
| Donor Management  | ✅      | ✅       | `/donors`      | Live          |
| Donor Screening   | ✅      | ✅       | `/screening`   | Live          |
| Blood Collection  | ⬜      | ⬜       | `/collection`  | In progress   |
| Blood Testing     | ⬜      | ⬜       | `/testing`     | In progress   |
| Inventory         | ⬜      | ⬜       | `/inventory`   | In progress   |
| Hospital Requests | ⬜      | ⬜       | `/requests`    | In progress   |
| Blood Issue       | ⬜      | ⬜       | `/issue`       | Deferred      |
| Blood Camps       | ⬜      | ⬜       | `/camps`       | Deferred      |
| Billing           | ⬜      | ⬜       | `/billing`     | Deferred      |
| Reports           | ⬜      | ⬜       | `/reports`     | Deferred      |
| Admin             | ⬜      | ⬜       | `/admin`       | Deferred      |

> Deferred modules are commented out in `Sidebar.jsx` and can be re-enabled when ready.

---

## Known Issues & Notes

- `dotnet run` starts on HTTP only (`http://localhost:5036`). The HTTPS profile requires a dev certificate — run `dotnet dev-certs https --trust` to enable it, then the backend will also bind to `https://localhost:7077`.
- `/api/auth/register` has no authorization guard. Remove or protect it before any public deployment.
- All timestamps are stored in UTC (`SYSUTCDATETIME()`).
- Dapper does not support `DateOnly` — use `DateTime?` for all date fields in models.
- `centerId` is embedded in the JWT. All data queries are automatically scoped to the logged-in user's center.
