# Bloody West — Setup & Run Guide

An e-commerce site for Bloody West, an underground rock'n'roll store (instruments, amps,
vinyl/tapes/CDs, rock apparel, collectibles and gifts).

- **Frontend:** `SourceCode/frontend` — React + Vite + MUI
- **Backend:** `SourceCode/backend` — Java + Spring Boot (Maven)
- **Database:** `SourceCode/database` — PostgreSQL dump

Requirements: Java 25 (JDK), Node.js 18+, PostgreSQL 17 running locally.

## 1. Database

Create the database and restore the provided dump.

```powershell
createdb -U postgres bloodywest
pg_restore -U postgres -h localhost -d bloodywest "SourceCode\database\bloodywest_backup.dump"
```

If `pg_restore` isn't available or fails, use the plain-text dump instead:

```powershell
psql -U postgres -h localhost -d bloodywest -f "SourceCode\database\bloodywest_backup.sql"
```

The backend expects:
- Host: `localhost:5432`
- Database: `bloodywest`
- User: `postgres`
- Password: `bloodywest123`

If your local PostgreSQL uses a different user/password, update
`SourceCode/backend/src/main/resources/application.properties` to match.

## 2. Backend

From `SourceCode/backend`:

```powershell
.\mvnw.cmd spring-boot:run
```

The API starts on `http://localhost:8080`.

## 3. Frontend

From `SourceCode/frontend`:

```powershell
npm install
npm run dev
```

The site opens on `http://localhost:5173`.

## 4. Test accounts

Sign-in uses Firebase (email/password). Two accounts already exist in the restored database:

| Email | Password | Role |
|---|---|---|
| `test@bloodywest.com` | `BloodyWest123!` | Regular customer |
| `admin@bloodywest.com` | `BloodyWest123!` | Admin (Backstage access) |

Log in as the admin account and open the "Backstage" link in the header to manage products,
orders, and customer messages.
