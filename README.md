# Requirements
 - Node.js (v18+)
 - PostgreSQL (v14+)
 - Internet connection (videos are embedded from YouTube)
 -pgAdmin (v9+) (Optional but sql's can be executed there instead of terminal if you wish.)

# How to run locally
 1.Clone the repository
 ```
 git clone <repository url>
 cd Track100
 ```
 2.Set up the database
  * Create a PostgreSQL database and name it track100
  * Run the sql files inside a db/ folder in order (1 to 4) using  pgAdmin or psql
  ```
  CREATE DATABASE track100;
  psql -U postgres -d track100 -v ON_ERROR_STOP=1 -f db/schema(1).sql
  psql -U postgres -d track100 -v ON_ERROR_STOP=1 -f db/seed(2).sql
  psql -U postgres -d track100 -v ON_ERROR_STOP=1 -f db/relations(3).sql
  psql -U postgres -d track100 -v ON_ERROR_STOP=1  -f db/videos(4).sql
  ```
 3. Configure
  * Inside server folder copy from .env.example into .env file and use personal password and such in format of
  PORT=3001

  DB_HOST=
  
  DB_PORT=5432
  
  DB_NAME=track100
  
  DB_USER=
  
  DB_PASSWORD=
  
 4. Starting the backend
  ```
  * In the server/ directory: start npm install and npm run dev
  * The backend runs at  http://localhost:3001
 
 ```
 5. Start the frontend
  * Open a terminal in client/ directory
  
```
  cd client
  npm install
  npm run dev
  ```
  * After that open http://localhost:5173 in your local browser


# Scripts
 * Since ı used scripts to create family trees and add horse pics
 they dont need to run seperatley. I left them for inspection


