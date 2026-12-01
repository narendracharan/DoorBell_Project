const mongoose=require("mongoose")

const local='mongodb://host.docker.internal:27017/doorbell'
mongoose
  .connect(local)
  .then(() => {
    console.log("Successfully connected to mongoDB");
  })
  .catch((err) => {
    console.log(err);
  });
  
