const app = require('./src/app');
const connection = require('./src/config/db');
require('dotenv').config();
const PORT = process.env.PORT || 7000;

connection();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});