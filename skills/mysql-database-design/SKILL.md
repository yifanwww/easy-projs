---
name: mysql-database-design
description: >-
  Write and maintain MySQL scripts. Use for table definitions, schema migrations, queries, and data
  fixes.
---

# MySQL scripts

Target MySQL 8.4.3 by default. Start with the project's current schema and migration conventions.

## Name database objects

Apply these conventions when creating or renaming database objects.

- Use lowercase English identifiers with underscores and write comments in English. Avoid MySQL
  keywords and reserved words. Give databases, tables, and columns names of at least two characters
  that start with a letter and end with a letter or digit.
- Make database names unique. Use `<name>_db`, as in `account_db`. For regional databases,
  put the ISO 3166-1 market code before `_db`, as in `admin_vn_db`.
- End table names with `_tab`. For sharded databases and tables, append the zero-based shard ID
  padded to eight digits, as in `account_db_00000000` and `order_tab_00000000`. Keep database and
  table names under 48 characters including shard suffixes.
- End column names that reference integer primary keys with `_id`, as in `order_id`.
- Use the DDL reviewer's default prefixes for secondary indexes. Use `idx_` for nonunique indexes
  and `uniq_` for unique indexes. Append the column names in index order, as in
  `idx_order_id_create_time` and `uniq_shop_id_order_id`.
- Prefix stored procedures with `sp_` and functions with `func_`.

## Write schemas and queries

- Enclose every identifier in backticks in MySQL scripts, including ordinary names and aliases.
  Quote each part of a qualified name separately, as in `` `order_tab`.`id` ``. Use single quotes
  for string literals and leave SQL keywords and built-in function names bare. Review the script
  for unquoted identifiers before delivery.
- Use InnoDB and `utf8mb4` for new tables. Prefer `utf8mb4_0900_ai_ci` for
  case- and accent-insensitive comparisons.
- Override the table default per column when comparison rules differ. Use `utf8mb4_0900_as_cs` for
  text where case and accents matter. For business codes that must match by Unicode code point, use
  `utf8mb4_0900_bin`. Use `VARBINARY` for tokens or hashes that must match byte for byte.
- For InnoDB tables with infrequent deletes, use `` `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT ``
  when the proposed primary key is nonsequential, including composite keys. Preserve required
  business-key uniqueness with a unique index. For TiDB, choose a primary key based on its write
  distribution.
- Prefer `BIGINT UNSIGNED` for IDs and unsigned numeric types when negative values are invalid. Use
  `INT` or `DECIMAL` over `FLOAT` or `DOUBLE` when values must be exact. Use `NOT NULL` unless the
  column needs to represent a missing value. Avoid `ENUM`.
- For new time columns, prefer Unix seconds stored as `INT UNSIGNED` or `BIGINT` over `DATETIME` or
  `TIMESTAMP`. Choose a type that covers the required date range and preserve the units of existing
  columns.
- Keep relational integrity and computation in the application. Omit foreign-key constraints. Use
  stored procedures or triggers only with project lead approval and avoid other stored routines.
- Test for missing values with `IS NULL` or `IS NOT NULL`. Avoid comparisons and membership tests
  against literal `NULL`.

## Maintain migrations and data fixes

- In versioned migrations, add a new migration to fix one that has already run. Check the change
  against existing data and callers.
- Before changing a collation, check joins and test existing unique keys for duplicates under the
  target collation. Include case, accent, and trailing-space variants in tests. For example, moving
  from `utf8mb4_unicode_ci` to `utf8mb4_0900_ai_ci` makes trailing spaces significant in `VARCHAR`
  comparisons.
- Append new columns by omitting `FIRST` and `AFTER` in `ADD COLUMN`. Before changing a column type
  or reducing its length, check that existing values fit. Before adding a unique index, check for
  duplicate keys.
- For writes on a production primary, aim for at most 1,000 affected rows per statement and per
  second. Split large inserts, updates, or deletes into batches using a stable key and pace the
  batches to limit replication lag.
