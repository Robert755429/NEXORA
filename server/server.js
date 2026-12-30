import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import { env } from './config/env.js';
import { rateLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import apiRoutes from './routes/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: env.corsOrigin || true, credentials: true }));
app.use(morgan('dev'));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/api', rateLimiter);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    service: 'NEXORA API',
    demoMode: env.demoMode,
    timestamp: new Date().toISOString()
  });
});

app.use('/api', apiRoutes);

const clientDistPath = path.resolve(__dirname, '../client/dist');
app.use(express.static(clientDistPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(clientDistPath, 'index.html'), (err) => {
    if (err) {
      res.status(200).json({
        ok: true,
        message: 'NEXORA backend attivo. Esegui il build del client per servire il frontend.'
      });
    }
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

const port = env.port || process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`NEXORA server in esecuzione sulla porta ${port} (DemoMode: ${env.demoMode})`);
});
