import { App } from "./App";
import { ClientRedis } from "./repository/infra/redis.client";

const port : number = 3000;

async function startServer() {
    const clientRedis = new ClientRedis();
    await clientRedis.connect();

    const app : App = new App(clientRedis);

    app.app.listen(port,()=>{
        console.log(`server is listen in ${port}`);
    });
}

startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});