import dotenv from 'dotenv';
import { createApp } from './app';

dotenv.config();

const app = createApp();
const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`PayTrack API listening on http://${HOST}:${PORT} (emulator: http://10.0.2.2:${PORT})`);
});
