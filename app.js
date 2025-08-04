const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const sequelize = require('./config/db'); 
const adminRoutes = require("./routes/userRoutes");
const db = require('./models');

// Load environment variables
dotenv.config();
const PORT = process.env.PORT || 5000;

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json())

// Routes
app.use('/api/auth', require('./routes/authRoutes')); 
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/stores", require("./routes/storeRoutes"));
app.use("/api/ratings", require("./routes/ratingRoutes"));
app.use("/api/admin", require("./routes/userRoutes"));

// Sync DB and start server
sequelize.sync({ force: false })
  .then(() => {
    console.log('✅ Database synced');
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Unable to connect to the database:', err);
  });

module.exports = app;
