const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

// whatever client sends the request is 'req'
// whatever server gets the response is 'res'
// '/' means default server
app.get("/", (req, res) => {
  res.send("Hello from Node API Server Updated");
});

// post is used for saving data
app.post("/api/products", (req, res) => {
  console.log(req.body);
  res.send(req.body);
});

mongoose
  .connect(
    "mongodb+srv://mtogasaki1026_db_user:dM2TCOYHLS2f0n5k@backenddb.2vfap6g.mongodb.net/Node-API?appName=BackendDB"
  )
  .then(() => {
    console.log("Connected to database!");
    app.listen(3001, () => {
      console.log("Server is running on port 3001");
    });
  })
  .catch(() => {
    console.log("Connection failed!");
  });
