# Oracle PL/SQL invoice package
A package, an audit trigger and error handling. Run invoice_pkg.sql in SQL*Plus, SQL Developer or Oracle's online SQL editor, then:

    DECLARE v NUMBER;
    BEGIN
      v := invoice_pkg.add_invoice('Acme', 500);
      invoice_pkg.mark_paid(v);
    END;
    /
    SELECT * FROM invoice_audit;
