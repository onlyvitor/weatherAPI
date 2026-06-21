import { App } from "./App";
import { ClientRedis } from "./repository/infra/redis.client";

const port : number = 3000;
const app : App = new App();

const clientRedis = new ClientRedis();
clientRedis.connect();

app.app.listen(port,()=>{
    console.log(`server is listen in ${port}`);
});