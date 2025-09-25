const express = require('express');
const dotenv = require("dotenv");
const cors = require('cors');

dotenv.config();
const app = express();
const port = process.env.PORT || 3001;

const authRoutes = require('./routes/authRoutes');
const apiRoutes = require("./routes/apiRoutes");


app.use(cors({ origin: '*' }));


app.use(express.json());

app.use('/api/auth', authRoutes);
app.use("/api", apiRoutes);


app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${port}`);
});
