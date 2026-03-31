const express = require('express');
const cors = require('cors');
const dijkstra = require('./routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/route', (req, res) => {
  const start = req.query.start;
  const end = req.query.end;

  if (!start || !end) {
    return res.status(400).json({
      message: 'Please provide start and end location'
    });
  }

  const result = dijkstra(start, end);
  res.json(result);
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});