Prompt: You are a senior Java reviewer. List the code smells, ranked by impact.

Response:
Code Review – InputUtility.java
The class is relatively small and readable, with input validation separated into dedicated methods. However, there are several issues affecting reliability, consistency, and maintainability.
Code smells ranked by impact
Rank	Code smell	Severity	Location	Impact
1	Inappropriate data type for monetary values	High	Lines 33–39	Using double for currency can introduce floating-point precision errors in banking transactions.
2	Inconsistent input validation	High	Lines 6–39	getMenuInput() and readNumber() retry invalid inputs, while readAmount() throws an exception.
3	Incorrect amount validation	High	Lines 36–39	The regex accepts zero despite the error message requiring a positive amount. Extremely large inputs can also produce Infinity.
4	Duplicated validation logic	Medium	Lines 7–19, 23–30	Both methods repeat integer parsing, exception handling, and retry logic.
5	Magic numbers	Medium	Lines 12–18	Hardcoded menu boundaries of 1 and 9 require changes in multiple places if the menu changes.
6	Tight coupling to console input/output	Medium	All methods	Direct use of Scanner and System.out makes isolated unit testing and reuse in other interfaces more difficult.
7	Multiple responsibilities within methods	Medium	All methods	Individual methods handle prompting, reading, parsing, validation, and error reporting.
8	Unhandled end-of-input condition	Medium	Lines 8, 26, 35	Calling nextLine() when no input remains can throw an unhandled NoSuchElementException.
9	Complex inline regular expression	Low	Line 36	The regular expression is difficult to understand without additional context and could be extracted into a named constant.
10	Swallowed exception	Low	Lines 15–17	The empty catch block may be confusing, although the comment explains that the exception is intentionally handled through a retry prompt.
11	Vague naming	Low	Lines 22, 33	readNumber() does not communicate that it specifically reads integers. field and operation could be more descriptive.
12	Instantiable utility class	Low	Line 5	All methods are static, but the class can still be instantiated unnecessarily.
13	Inconsistent indentation	Low	Lines 6–31	Inconsistent spacing and indentation reduce readability.

Recommended refactoring techniques
Code smell	Recommended refactoring
Inappropriate monetary data type	Replace double with BigDecimal
Inconsistent validation	Standardize input-validation behavior
Incorrect amount validation	Extract and improve amount validation
Duplicated validation logic	Extract Method
Magic numbers	Replace Magic Number with Symbolic Constant
Tight coupling	Separate input validation from console interaction
Multiple responsibilities	Extract Method
Unhandled end-of-input	Add explicit input availability checks
Complex regular expression	Extract Constant
Vague naming	Rename Method / Rename Variable
Instantiable utility class	Introduce a private constructor
Inconsistent indentation	Apply consistent code formatting

Recommended priority
High priority — correctness and reliability
1. Correct monetary precision.
2. Reject invalid monetary amounts.
3. Standardize validation and exception handling.
Medium priority — maintainability
4. Extract duplicated integer-parsing logic.
5. Replace hardcoded menu boundaries with constants.
6. Separate validation from console interaction.
7. Handle end-of-input conditions.

Low priority — readability and design
8. Extract the regular expression into a constant.
9. Improve variable and method names.
10. Prevent utility class instantiation.
11. Standardize formatting.
