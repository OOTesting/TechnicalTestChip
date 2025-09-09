# JS API project

This is a technical test for chip, a project for automated API testing with JS + Supertest + Jest for the  [Realtime exchanges] API.   

Tools used for this project are: 

- Node.JS: 
- Supertest
- Jest
- Docker
- cross-env

## Installation

- Node.js & npm → download https://nodejs.org/en and install
- VS Code (or any code editor)
- Jest → Test runner
- Supertest → API testing [npm install --save-dev jest supertest - will install both supertest and jest]
- Jest HTML Reporter for test reports [npm install --save-dev jest jest-html-reporter]
- cross-env  → small app that sets environment variables on all platforms [npm install --save-dev cross-env. Update the package.json 

    "scripts": {
  "test": "cross-env NODE_ENV=test jest"
}
]
 - dotenv → install dotenv into environment [npm install dotenv]



## Configuration


## Project Structure

```
<api-test>-project/
├─ data/ # Directory with test data
├─ helpers/ # Directory with helper functions or utilities
├─ node_modules/ # Installed dependencies
├─ reports/ # Generated HTML reports
├─ tests/ # Test files
├─ .env # Environment settings
├─ Dockerfile # Docker configuration
├─ jest.config.js # Jest configuration
├─ package.json # Project dependencies and scripts
├─ README.md # Project documentation
└─ testreport.html # Jest HTML report output
```

## How to run tests (local environment)
Tests can be ran using one of the following commands:  

## Run the whole suite

- npm run jest tests

## Run a single test case

- npm run jest tests/symbols.spec.js 

## How to run tests (docker)

- docker run --rm -v ${PWD}/reports:/app/reports jest-tests   

After running, the Jest HTML report will be available in your local ./reports folder 


By default, this will run the whole test suite. If you want to change this behavior, feel free to modify docker-compose.yml or to run the container through the command line 





