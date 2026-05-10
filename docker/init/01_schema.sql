CREATE TABLE transactions (
    id              UUID PRIMARY KEY,
    date            DATE NOT NULL,
    from_account_id TEXT NOT NULL,
    to_account_id   TEXT NOT NULL,
    amount          NUMERIC(12, 2) NOT NULL,
    category        TEXT,
    description     TEXT,
    is_recurring    BOOLEAN
);
