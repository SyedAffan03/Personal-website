INSERT INTO customer (name) VALUES ('Acme Traders'), ('Blue Dock Ltd');
INSERT INTO invoice (customer_id, issued_on, amount) VALUES
  (1, '2026-01-10', 500), (1, '2026-02-05', 250), (2, '2026-02-09', 900);
INSERT INTO payment (invoice_id, amount) VALUES (1, 500), (3, 400);

-- Open invoices
SELECT * FROM invoice_balance WHERE due <> 0 ORDER BY invoice_id;

-- Running total billed per customer
SELECT c.name, i.issued_on, i.amount,
       SUM(i.amount) OVER (PARTITION BY c.id ORDER BY i.issued_on) AS running_total
FROM invoice i JOIN customer c ON c.id = i.customer_id
ORDER BY c.name, i.issued_on;
