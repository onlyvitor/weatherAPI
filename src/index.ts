import { App } from "./App";

const port : number = 3000;
const app : App = new App();

app.app.listen(port,()=>{
    console.log(`server is listen in ${port}`);
});