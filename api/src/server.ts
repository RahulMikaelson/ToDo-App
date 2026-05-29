import Express from "express";
import appConfig from "./config/app.config.js";
const app = Express();

app.get("/health-check", (req, res) => {
    return res.status(200).json({ status: "UP", "App Name": appConfig.appName });
});

export default app;