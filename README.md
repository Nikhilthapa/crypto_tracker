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

