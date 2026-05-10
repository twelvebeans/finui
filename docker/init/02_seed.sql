COPY transactions (id, date, from_account_id, to_account_id, amount, category, description, is_recurring)
FROM '/docker-seed/finsynth_transactions.csv'
WITH (FORMAT csv, HEADER true);
