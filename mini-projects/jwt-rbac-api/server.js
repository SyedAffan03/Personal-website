import { createApp } from './app.js';

const secret = process.env.JWT_SECRET;
if (!secret) throw new Error('Set JWT_SECRET before starting');
createApp(secret).listen(3000, () => console.log('API on http://localhost:3000'));
