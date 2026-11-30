# Nova Request

Nova Request is an API testing tool I built to send HTTP requests, inspect responses, and manage API collections directly from the browser.

[Live Demo](https://nova-request.vercel.app/auth/login)

## About

I've worked with APIs throughout my experience as a developer, and I wanted to build my own tool for testing them.

The idea behind Nova Request was to have a place where I could test endpoints, save requests, check responses, and organize my API work without having to configure the same requests repeatedly.

I'm still working on the project and improving it whenever I find something that could work better.

## Features

- Send HTTP requests
- Configure headers, parameters, and request bodies
- Test endpoints that require authentication
- View response bodies, status codes, and headers
- Create and manage collections
- Access and reuse previous requests
- Share API resources with other users
- User authentication and account management

## Built With

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Node.js, Express.js
- Database: PostgreSQL, Prisma
- State management: Zustand
- Authentication: JWT, bcryptjs

## Project Structure

The frontend and backend are separated into two directories.

The frontend contains the request builder, response viewer, collections, and other parts of the interface. The backend handles request execution, authentication, and database operations.

I use Zustand to manage request state on the frontend and Prisma to work with PostgreSQL on the backend.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/mostafaabb/Nova-Request.git
cd Nova-Request
```

Node.js and PostgreSQL are required to run the project locally. Both the frontend and backend require their own environment configuration.

## Current Work

I'm currently working on automated testing and improving how the application handles errors.

I'm also exploring Playwright for end-to-end testing and Grafana k6 for performance testing.

## Author

Mostafa Borshalli

- [Portfolio](https://mostafa-portfolio-black.vercel.app/)
- [LinkedIn](https://linkedin.com/in/mostafa-borshalli-7a152a327/)
- [GitHub](https://github.com/mostafaabb)
