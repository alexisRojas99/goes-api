import { Router } from 'express';
import pidusage from 'pidusage';

const router = Router();

router.get('/', async (req, res) => {
  const stats = await pidusage(process.pid);
  res.json({
    stats: 'Ok',
    cpu: `${stats.cpu} %`,
    avgResponse: `${stats.ctime / 1000} seg`,
    memory: `${stats.memory / 1024 / 1024} MB`,
  });
});

export default router;
