import appConfig from "./config/app.config.js";
import app from "./server.js";


app.listen(appConfig.port, () => {
    console.log(`Applicaiton Started on Port: ${appConfig.port} in ${appConfig.nodeEnv}`);
});