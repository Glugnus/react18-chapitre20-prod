const express = require("express");
const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://jean:123@cluster0.0qmbppq.mongodb.net/r18c20prod?appName=Cluster0",
  )
  .then(() => {
    console.log("CONNEXION DB OK !");
  })
  .catch((e) => {
    console.log(e);
  });

const app = express();

app.use(express.static(`${__dirname}/../client/dist`));
app.listen(80);
