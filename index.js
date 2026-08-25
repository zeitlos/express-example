import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (request, response) => {
  response.json({ message: 'Deployed on Lucity', uptime: process.uptime() });
});

app.get('/healthz', (request, response) => {
  response.status(200).send('ok');
});

app.listen(port, () => {
  console.log(`listening on ${port}`);
});
