# Finance

## Description

A full-stack stock market web application built with Java, Spring Boot and TypeScript, with SQLite for persistent data storage.

The application allows users to look up stock quotes and simulate stock trades using real-time stock prices and virtual funds. Users can also manage their portfolio and view their transaction history through a web interface.
## Features

- 🔐 **Authentication:** Register, log in and securely manage user sessions.
- 📈 **Stock quotes:** Look up stock prices.
- 🛒 **Stock Trading:** Buy and sell shares using virtual funds.
- 💰 **Portfolio:** View your stock holdings and available cash balance.
- 📊 **Transaction history:** View previous stock purchases and sales.
- 💵 **Virtual funds:** Deposit and withdraw funds.

## Built With

**Backend:** Java, Spring Boot, Spring Data JPA  
**Frontend:** HTML, CSS, TypeScript  
**Database:** SQLite  
**ORM:** Hibernate  
**Build Tool:** Gradle  
**Containerisation:** Docker

[![My Skills](https://skillicons.dev/icons?i=java,spring,hibernate,sqlite,gradle,html,css,ts,docker)](https://skillicons.dev)

## Requirements

- Java 17 (JDK)
- Docker 
- Docker Compose

*MySQL Server is provided through Docker Compose, so it does not need to be installed separately.*

*Gradle does not need to be installed separately, as the project includes the Gradle Wrapper.*

## Setup

1. Clone this repository:

```bash
  git clone https://github.com/lewisbensted/finance.git
  cd finance
```

2. Setup the project:

```bash
npm run setup
```

3. Create environment files:

```bash
cp .env.dev.example .env.dev (for dev and test)
cp .env.dev.example .env.prod
```
Update .env.dev and .env.prod with your local credentials and configuration.


## Running the Application

### Development & Testing

Start the MySQL server using Docker Compose:
```bash
npm run dev:db:start
```

Connect directly to the database:
```bash
npm run dev:db:shell
```

Start the frontened and backend applications concurrently in watch mode:
```bash
npm run dev
```

The application will be available at: [http://localhost:8080](http://localhost:8080)

Run tests:
```bash
npm run test
```

Stop the development database server:
```bash
npm run dev:db:stop 
```
Stop the development database server and remove containers:
```bash
npm run dev:db:down
```
Stop database server and delete stored data (⚠️ destructive):
```bash
npm run dev:db:kill
```

### Production

Start the MySQL server, as well as build and run the application:
```bash
npm run prod:start
```
Stop the application servers:
```bash
npm run prod:stop
```
Stop the application servers and remove containers:
```bash
npm run prod:down
```
Stop the application servers and delete stored data (⚠️ destructive):
```bash
npm run prod:kill
```







