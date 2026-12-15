const express = require('express');
const app = express();
app.use(express.static(__dirname + '/public'));
const PORT = 3000;

// Import route file
const Routes = require('./routes/bookRoute');

// Mount the route at /api/book
app.use('/api/book', Routes);


app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
