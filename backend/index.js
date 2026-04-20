require('dotenv').config();

const path = require('path');
const jsonServer = require('json-server');
const auth = require('json-server-auth');

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 3001;

server.db = router.db;

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Protect resources (requires Bearer token)
server.use(
  auth.rewriter({
    users: 660,
    categories: 660,
    menus: 660,
    reservations: 660,
    payments: 660,
  })
);

server.use(auth);
server.use(router);

server.listen(PORT, () => {
  console.log(`JSON Server Auth running on http://localhost:${PORT}`);
});
