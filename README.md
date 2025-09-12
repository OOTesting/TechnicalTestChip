# JS API project

This is a technical test for chip, a project for automated API testing with JS + Supertest + Jest for the  [Realtime exchanges -https://exchangeratesapi.io/] API.   

Tools used for this project are: 

- Node.JS 
- Supertest
- Jest
- Docker
- cross-env
- dotenv

## Installation

- Node.js & npm → download https://nodejs.org/en and install
- VS Code (or any code editor)
- Jest → Test runner
- Supertest → API testing [npm install --save-dev jest supertest - will install both supertest and jest]
- Jest HTML Reporter for test reports [npm install --save-dev jest-html-reporter]
- cross-env  → small app that sets environment variables on all platforms [npm install --save-dev cross-env. Update the     package.json 

    "scripts": {
        "test": "cross-env NODE_ENV=test jest"
}

  Also create a .env.test file and place the API key value as - EXCHANGE_API_KEY=fdfsdfsdsdfsdf435235

]
 - dotenv → install dotenv into environment [npm install dotenv]



## Configuration

```
<api-test>-project/
|- data/ - Directory with test data 
|- helpers/ - Directory with helper or utils
|- node_modules/ 
|- reports/ - HTML report file
|- tests/ - Directory with tests
| - .env.test  - Specific environment settings (API key is obtained from https://exchangeratesapi.io/)
| - Dockerfile
| - jest.config
| - package.json
| - Readme
| - Jenkins 
| - .github/  - Directory with yaml file for ithub actions [WIP]
| - testreport.html 
```



## How to run tests (local environment)
Tests can be ran using one of the following commands:  

## Run the whole suite

- npm tests

## Run a single test case

- npm test -- tests/currentxchange.spec.js

## How to run tests (docker)

- docker run --rm -v ${PWD}/reports:/app/reports jest-tests   

After running, the Jest HTML report will be available in your local ./reports folder in all instances

By default, this will run the whole test suite. If you want to change this behavior, feel free to modify docker-compose.yml or to run the container through the command line 





