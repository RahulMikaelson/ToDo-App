import 'dotenv/config';

interface AppConfig {
    appName: string;
    nodeEnv: string;
    port: string;
}

const appConfig: AppConfig = {
    appName: process.env.APP_NAME || "TODO",
    nodeEnv: process.env.NODE_ENV || "DEV",
    port: process.env.PORT || "3000"
}

export default appConfig;