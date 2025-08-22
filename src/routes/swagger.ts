import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import { Router } from 'express';
import { join } from 'path';

const router = Router();

const swaggerDoc = YAML.load(join(__dirname, '../docs/index.yaml'));

swaggerDoc.info.description = `Documentation (${process.env.APP_ENV})`;

router.use(
  '/docs',
  swaggerUi.serveFiles(swaggerDoc),
  swaggerUi.setup(swaggerDoc, {
    customSiteTitle: 'MICROSERVICE DOCS',
    customCss: '.swagger-ui .title::before { content: "MICROSERVICE DOCS"; }',
  }),
);

router.use('/collections.json', (req, res) => {
  res.header('Content-Type', 'application/json');
  res.sendFile(join(__dirname, '../docs/collections.json'));
});

export default router;
