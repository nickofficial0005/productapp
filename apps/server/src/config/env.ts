import dotenv from 'dotenv';
import path from 'path';

// Load .env.local before other imports
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
