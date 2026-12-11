#!/usr/bin/env bash
# Idempotently create the Postgres database named by $DATABASE_NAME on the
# $DATABASE_HOST server, if it doesn't already exist. Used before running
# migrations/tests/e2e against calendar_test / calendar_e2e, which aren't
# provisioned by docker-compose-dev.yaml (only calendar_dev is).
set -euo pipefail

: "${DATABASE_HOST:=calendar-db}"
: "${DATABASE_USERNAME:=postgres}"
: "${DATABASE_PASSWORD:=postgres}"
: "${DATABASE_NAME:?DATABASE_NAME must be set}"

PGPASSWORD="$DATABASE_PASSWORD" psql -v ON_ERROR_STOP=1 -h "$DATABASE_HOST" -U "$DATABASE_USERNAME" -d postgres -t -c \
  "SELECT 'CREATE DATABASE \"$DATABASE_NAME\"' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = '$DATABASE_NAME')" \
  | PGPASSWORD="$DATABASE_PASSWORD" psql -v ON_ERROR_STOP=1 -h "$DATABASE_HOST" -U "$DATABASE_USERNAME" -d postgres
