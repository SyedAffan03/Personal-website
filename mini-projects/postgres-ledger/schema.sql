-- Invoices, payments and reconciliation (PostgreSQL 14+)
CREATE TABLE customer (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);
CREATE TABLE invoice (
  id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id integer NOT NULL REFERENCES customer,
  issued_on   date NOT NULL,
  amount      numeric(12,2) NOT NULL CHECK (amount > 0)
);
CREATE TABLE payment (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  invoice_id integer NOT NULL REFERENCES invoice,
  amount     numeric(12,2) NOT NULL CHECK (amount > 0)
);
CREATE INDEX ON invoice (customer_id, issued_on);
CREATE INDEX ON payment (invoice_id);

CREATE VIEW invoice_balance AS
SELECT i.id AS invoice_id, c.name AS customer, i.amount,
       COALESCE(SUM(p.amount), 0) AS paid,
       i.amount - COALESCE(SUM(p.amount), 0) AS due
FROM invoice i
JOIN customer c ON c.id = i.customer_id
LEFT JOIN payment p ON p.invoice_id = i.id
GROUP BY i.id, c.name;
