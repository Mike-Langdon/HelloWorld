import express from 'express';

const app = express();

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

if (require.main === module) {
  app.listen(3000, () => {
    console.log('App listening on port 3000');
  });
}

export default app;
