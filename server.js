// server.js
const app = require("./app");
const { sequelize } = require("./models");
const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true }).then(() => {
  console.log("MySQL Database synced");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
