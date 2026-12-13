#Requirements
 - Node.js (v18+)
 - PostgreSQL (v14+)

#How to run locally
 1.Clone the repository
 ```
 git clone <repository url>
 cd track100
 ```
 2.Set up the database
  * Create a PostgreSQL database and name it track100
  ```
  CREATE DATABASE track100;
  ```
  *Run the sql files inside a db/ folder in order (1 to 3) using  pgAdmin or psql
 
 
 3. Configure
  * Inside server folder copy from .env.example into .env file and use personal password and such in format of
  PORT=3001
  DATABASE_URL=postgres://<user>:<password>@<host>:5432/<dbname>
 4. Staring the backend
  * In the server/ directory: start npm install and npm run dev
  * The backend runs at  http://localhost:3001
 5. Start the frontend
  * Open a terminal in client/ directory
  ```
  cd cilent
  npm install
  npm run dev
  ```
  * After that open http://localhost:5173 in your local browser



