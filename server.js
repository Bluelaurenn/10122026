const express = require('express');
const bodyParser = require('body-parser');
const routeusers = require('./router/routeusers');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

app.use('/users', routeusers);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});