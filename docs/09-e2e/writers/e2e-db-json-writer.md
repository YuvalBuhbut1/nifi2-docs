# 🗄️ E2E DB JSON Writer

> 🟩 **E2E building block.** You describe it in your E2E flow request; we run it for you on the central NiFi environments.

## 💡 What it does

Writes JSON data into a **relational database table** (insert / update / upsert).

## 🎯 When to use it

- Your data arrives as JSON and should end up in a table

## 📝 What you provide

<!-- TODO(sierra): replace the generic "What you provide" list with the exact E2E request fields from the NiFi 1 page, and add an example request. -->

| Field | Description |
|---|---|
| Database | Connection details (provided through the E2E request process) |
| Schema & table | e.g. `sales.orders` |
| Operation | Insert / update / upsert / delete |
| Key columns | For update / upsert |

## ⚙️ Under the hood

`PutDatabaseRecord` with a JSON record reader and `DBCPConnectionPool`. See [Write to SQL DB](../../08-flows/writers/write-to-sql-db.md).

⬅️ Back to [E2E home](../README.md)
