# Express MongoDB Boilerplate

An Express Boilerplate with Javascript ES6 (module) style and MongoDB

## Installation

Clone this express-mongo-boilerplate with git

```bash
  git clone https://github.com/farhannjb/express-mongo-boilerplate
  cd express-mongo-boilerplate
  ## rename .env.development to .env
  ## adjust the value inside as you needed
  yarn install
```

## Folder Structure

```
.
├── /config               # all about configuration
├── /controllers
│ └── sampleController.js # sample controller
├── /database
│ └── migrations          # migration folder
├── /helper
│ └── response.js         # default JSON response
├── /middlewares
├── /models               # database models
├── /public               # public folder/file
├── /routes
│ ├── v1                  # version 1.0 endpoint
│ └── index.js
├── /services
│ └── sampleService.js    # sample services
├── /tests                # test directory
├── /views
│ └── home.ejs            # sample EJS view
├── env.development       # sample environment variable files
├── .gitignore
├── app.js
├── eslint.config.js      # ESLint configuration
├── jsconfig.json
├── package.json
└── README.md
```

## Environment Variables

To run this project, you will need to add the following environment variables to your .env file

`NODE_ENV`

`MONGODB_URL`
`DB_NAME`

`JWT_SECRET`
`JWT_REFRESH_SECRET`
`JWT_ALGORITHM`
`JWT_EXPIRES_IN`

## Tech

- [expressJS](https://expressjs.com/) - a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications
- [nodemon](https://nodemon.io/) - Simple monitor script for use during development of a Node.js app
- [JWT](https://jwt.io/) - a compact URL-safe means of representing claims to be transferred between two parties
- [morgan](https://github.com/expressjs/morgan) - HTTP request logger middleware for node.js
- [chalk](https://github.com/chalk/chalk#readme) - Terminal string styling done right
- [mongoose](https://mongoosejs.com/) - Elegant MongoDB object modeling for Node.js
- [Jest](https://jestjs.io) - A delightful JavaScript Testing Framework with a focus on simplicity
- [ESLint](https://eslint.org/) - ESLint statically analyzes your code to quickly find problems. It is built into most text editors and you can run ESLint as part of your continuous integration pipeline
- [migrate-mongo](https://github.com/seppevs/migrate-mongo) - A database migration tool for MongoDB in Node

## Script

- `yarn start` - Runs the application using Node.js
- `yarn dev` - Runs the application in development mode with automatic restarts using `nodemon`
- `yarn test` - Run the test
- `yarn lint` - Run linter
- `yarn migrate:create [collection_name]` - To create migration
- `yarn migrate:up` - Run migration
- `yarn migrate:down` - Rollback migration

## Authors

- [@farhannjb](https://github.com/farhannjb)
