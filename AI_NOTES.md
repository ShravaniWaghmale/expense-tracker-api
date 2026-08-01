# AI_NOTES.md

# AI Usage Notes

## AI Tools Used

- ChatGPT (OpenAI)

---

## Where AI Assisted

AI was used as a development assistant throughout the project, including:

- Designing the initial project structure
- Generating the Express.js server and route scaffolding
- Suggesting the controller and utility file organization
- Helping implement the required REST API endpoints
- Assisting with file-based JSON storage
- Generating the initial Jest and Supertest test cases
- Creating the Swagger/OpenAPI documentation
- Assisting with the README documentation

---

## What I Implemented, Validated, or Changed

Although AI provided guidance and initial code suggestions, I reviewed, tested, and modified the implementation before finalizing it.

Changes and validations I performed include:

- Verified every endpoint manually using Postman.
- Fixed compatibility issues between Jest and the `uuid` package by replacing it with Node.js's built-in `crypto.randomUUID()`.
- Added input validation for required fields and invalid request data.
- Verified correct HTTP status codes and API responses.
- Added Swagger/OpenAPI documentation as the optional bonus feature.
- Executed the complete automated test suite and confirmed all tests passed successfully.
- Reviewed the overall project structure and documentation before submission.

---

## AI Suggestions I Chose Not to Use

AI suggested a few approaches that I intentionally did not adopt:

- Using MongoDB for data persistence. I chose a local JSON file because the assignment explicitly stated that a database was not required.
- Adding additional features beyond the assignment requirements. I kept the implementation focused on the requested functionality, with Swagger/OpenAPI documentation as the only optional bonus feature.

---

## Testing Performed

The application was tested by:

- Manual API testing using Postman.
- Automated API testing using Jest and Supertest.

All required API endpoints were verified and the automated test suite passed successfully.