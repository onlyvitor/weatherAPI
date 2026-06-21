import { createClient } from 'redis';

export class ClientRedis {
    public client = createClient({
        url: process.env.REDIS_URL,
    });

    async connect() {
        try{
            await this.client.connect();
            console.log('Connected to Redis');
        } catch (error) {
            console.error('Error connecting to Redis:', error);
            }
    }
}