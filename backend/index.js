import { app } from "./server.js";
import { db } from "./src/db/connect.db.js";



let Port = process.env.PORT||4000
db().then(()=>{
  app.listen(Port,()=>{
  console.log(`Server is listening on Port ${Port}`);
  
})
})
import { router } from "./src/routes/Router.route.js";

app.use('/api/v1',router)



