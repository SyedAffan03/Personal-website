-- Oracle 12c+ : invoices with a PL/SQL package and an audit trigger
CREATE TABLE invoices (
  id       NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer VARCHAR2(100) NOT NULL,
  amount   NUMBER(12,2) NOT NULL CHECK (amount > 0),
  status   VARCHAR2(10) DEFAULT 'OPEN' NOT NULL CHECK (status IN ('OPEN','PAID'))
);

CREATE TABLE invoice_audit (
  invoice_id NUMBER NOT NULL,
  old_status VARCHAR2(10),
  new_status VARCHAR2(10),
  changed_at TIMESTAMP DEFAULT SYSTIMESTAMP
);

CREATE OR REPLACE TRIGGER invoices_status_audit
AFTER UPDATE OF status ON invoices
FOR EACH ROW
BEGIN
  INSERT INTO invoice_audit (invoice_id, old_status, new_status)
  VALUES (:OLD.id, :OLD.status, :NEW.status);
END;
/

CREATE OR REPLACE PACKAGE invoice_pkg AS
  FUNCTION add_invoice(p_customer VARCHAR2, p_amount NUMBER) RETURN NUMBER;
  PROCEDURE mark_paid(p_id NUMBER);
END invoice_pkg;
/

CREATE OR REPLACE PACKAGE BODY invoice_pkg AS
  FUNCTION add_invoice(p_customer VARCHAR2, p_amount NUMBER) RETURN NUMBER IS
    v_id NUMBER;
  BEGIN
    INSERT INTO invoices (customer, amount) VALUES (p_customer, p_amount)
    RETURNING id INTO v_id;
    RETURN v_id;
  END;

  PROCEDURE mark_paid(p_id NUMBER) IS
  BEGIN
    UPDATE invoices SET status = 'PAID' WHERE id = p_id AND status = 'OPEN';
    IF SQL%ROWCOUNT = 0 THEN
      RAISE_APPLICATION_ERROR(-20001, 'No open invoice with id ' || p_id);
    END IF;
  END;
END invoice_pkg;
/
