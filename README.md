Crypto Tracker (In-memory)
==========================

What you get:
- An Express server (server/) that keeps coin data in-memory.
- A small React frontend (client/) that talks to the server.
- No database is used; all storage is in server memory (an array).
- To run:
  1) Start the server:
     cd server
     npm install
     npm start
  2) Start the client:
     cd client
     npm install
     npm start
  3) Open http://localhost:3000

Important:
- Because storage is in-memory, restarting the server clears all coins.
- The server simulates prices (randomized around a base value) to show values without calling an external API.


## TLS / Proxy notes

If you see TLS errors like `self-signed certificate in certificate chain`, you can run the server with one of the following options:

- Provide a corporate CA PEM and run: `CORP_CA_PATH=./corp-ca.pem node index.js`
- Or use system: `NODE_EXTRA_CA_CERTS=./corp-ca.pem node index.js`
- If your environment requires a proxy, set `HTTPS_PROXY`/`HTTP_PROXY` before starting.
- **Temporary insecure** (only for local testing): `ALLOW_INSECURE_TLS=1 node index.js` (disables cert verification, not for production).
