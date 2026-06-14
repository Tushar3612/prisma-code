import http from 'http';
import app from './app.js';
import { env } from './config/env.js';


const server = http.createServer(app);

server.listen(env.PORT, () => {
  console.log(`\u2705 Server is running on http://${env.HOST}:${env.PORT}`);
});

