# AI Usage Notes

## AI-generated Assistance

I used ChatGPT to assist with:

- Initial Express project structure
- REST API endpoint design
- File-based JSON storage approach
- Writing Jest and Supertest test cases
- Documentation (README.md)
- Code organization into routes, controllers, and utilities

## What I Validated and Changed

- Implemented and verified all endpoints manually using Postman.
- Replaced the `uuid` package with Node.js `crypto.randomUUID()` after encountering compatibility issues with Jest.
- Tested all API endpoints and ensured correct HTTP status codes.
- Verified that all automated tests passed successfully.

## AI Suggestions Not Used

- AI suggested using MongoDB initially, but I chose local JSON file storage because the assignment explicitly stated that a database was not required.
- I did not add extra features beyond the assignment requirements, keeping the implementation focused and simple.