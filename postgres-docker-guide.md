
# 📘 PostgreSQL Docker Quick Guide

This guide helps you connect to a PostgreSQL container, list databases and tables, and perform basic operations like creating a table and inserting rows.

---

## 🐳 Step 1: Connect to PostgreSQL in Docker

If your PostgreSQL container is named `postgres`, run:

```bash
docker exec -it postgres-db psql -U postgres
```

- Replace `postgres` with your container name if different.
- If you use a custom user, change `-U postgres` to your username.

---

## 📂 Step 2: Show Databases

Once inside the `psql` shell, list all databases:

```sql
\l
```

---

## 📂 Step 3: Connect to a Specific Database

Pick a database (e.g., `mydb`) and connect:

```sql
\c mydb
```

---

## 📋 Step 4: Show Tables in the Current Database

```sql
\dt
```

This displays all tables in the connected database.

---

## ➕ Step 5: Create a Table

Create a `users` table with basic columns:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE
);
```

---

## ➕ Step 6: Insert a Row into the Table

```sql
INSERT INTO users (name, email) VALUES ('Achraf', 'achraf@example.com');
```

---

## 🔍 Step 7: View the Inserted Data

```sql
SELECT * FROM users;
```

---

## ✅ Done!

You’ve connected to PostgreSQL in Docker, viewed databases and tables, created a table, and inserted data.

---
