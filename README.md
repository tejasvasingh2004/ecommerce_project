# E-commerce backend

The start of an e-commerce backend in Node.js, Express and PostgreSQL. So far it has user accounts: registration, login and a protected profile route. Products, cart and orders are not built yet.

## What works

- `POST /api/auth/register`: creates a user. The password is hashed with bcrypt, and a duplicate email returns `400`.
- `POST /api/auth/login`: checks the password and returns a JWT that expires after 1 hour.
- `GET /api/auth/me`: returns the logged-in user. Send the token in the `Authorization` header as is, without a `Bearer ` prefix.

## Run it

You need Node.js 18+ and PostgreSQL.

1. Create a database named `ecommerce_db`, and set your Postgres user and password in `knexfile.js`.
2. Create a `.env` file containing `JWT_SECRET=<any long random string>`.
3. Install, migrate and start:

```bash
npm install
npx knex migrate:latest   # creates the users table
node server.js            # http://localhost:3000
```

## Example

```bash
curl -X POST localhost:3000/api/auth/register -H "Content-Type: application/json" \
  -d '{"name":"Asha","email":"asha@example.com","password":"secret123"}'

curl -X POST localhost:3000/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"asha@example.com","password":"secret123"}'
# -> {"token":"..."}

curl localhost:3000/api/auth/me -H "Authorization: <token>"
```

## Code layout

```
server.js                     Express app
routes/auth.js                register, login, /me
middleware/route/verifytoken.js  JWT check
migrations/                   users table
db/knex.js, knexfile.js       database connection
```
