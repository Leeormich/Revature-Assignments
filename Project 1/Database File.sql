CREATE DATABASE IF NOT EXISTS banking_db;
USE banking_db;

CREATE TABLE IF NOT EXISTS customers (
    customer_id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15) NOT NULL
) AUTO_INCREMENT=10000;

CREATE TABLE IF NOT EXISTS accounts (
    account_number BIGINT NOT NULL PRIMARY KEY,
    customer_id INT NOT NULL,
    account_type VARCHAR(20) NOT NULL,
    balance DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    created_date DATE NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id),
    CHECK (account_type IN ('Savings', 'Current')),
    CHECK (balance >= 0)
);

CREATE TABLE IF NOT EXISTS transactions (
    transaction_id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    account_number BIGINT NOT NULL,
    transaction_type VARCHAR(20) NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    transaction_reference VARCHAR(50),
    transaction_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (account_number)
        REFERENCES accounts(account_number),
    INDEX idx_transfer_reference (transaction_reference),
    CHECK (
        (
            transaction_type IN ('DEPOSIT', 'WITHDRAWAL')
            AND amount > 0
        )
        OR
        (
            transaction_type IN ('TRANSFER OUT', 'TRANSFER IN')
            AND amount > 0
            AND transaction_reference IS NOT NULL
        )
    )
) AUTO_INCREMENT=500000;