# Knex CLI Commands Cheat Sheet
Run these commands from your project root terminal.

## Initialize Knex (only once)
```bash
npx knex init
```
Creates a basic `knexfile.js`.
---
## Create a new migration
```bash
npx knex migrate:make <migration_name> --env <environment>
```
Example:

```bash
npx knex migrate:make create_users_table --env development
```
---

## Run all pending migrations
```bash
npx knex migrate:latest --env <environment>
```
Example:

```bash
npx knex migrate:latest --env production
```
---
## Rollback the last batch of migrations
```bash
npx knex migrate:rollback --env <environment>
```
Example:

```bash
npx knex migrate:rollback --env staging
```
---
## List executed migrations
```bash
npx knex migrate:list --env <environment>
```
---
## Make a seed file (for populating data)
```bash
npx knex seed:make <seed_name> --env <environment>
```
Example:

```bash
npx knex seed:make initial_users --env development
```
---
## Run seeds (populate tables with data)
```bash
npx knex seed:run --env <environment>
```
## Rollback seeds (not always supported)
Knex doesn’t natively support seed rollbacks, you’d have to write scripts to undo seed data.
---
## Quick Tips
- Replace `<environment>` with `development`, `staging`, or `production` based on your `knexfile.js`.
- You can omit `--env` and it defaults to `development`.
- Always run migrations before running your app to keep the database schema up to date.