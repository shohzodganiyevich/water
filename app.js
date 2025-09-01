const express = require("express");
const app = express();
const config = require("config");
app.use(express.json());
const PORT = config.get("port");
const indexRoutes = require("./routes");

app.use("/api", indexRoutes);

async function start() {
  try {
    app.listen(PORT, () =>
      console.log(`Server started at http://localhost:${PORT}`)
    );
  } catch (error) {
    console.log(error);
  }
}
start();
