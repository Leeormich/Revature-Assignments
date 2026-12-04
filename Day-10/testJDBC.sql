USE wipro;

CREATE TABLE users(
	id BIGINT PRIMARY KEY,
	firstname VARCHAR(100),
    lastname VARCHAR(100),
    email VARCHAR(150)
);

INSERT INTO users
VALUES (1, "Malcolm", "LastName", "132@email.com");
INSERT INTO users
VALUES (2, "Leeor", "LastName", "465@email.com");

COMMIT;

SELECT * FROM users;

 USE testdb;
 
  DROP FUNCTION IF EXISTS add_numbers;
 
  DELIMITER $$
 
  CREATE FUNCTION add_numbers(a INT, b INT)
  RETURNS INT
  DETERMINISTIC
  BEGIN
      RETURN a + b;
  END$$
 
  DELIMITER ;
 
  SELECT add_numbers(5, 10); 
  
