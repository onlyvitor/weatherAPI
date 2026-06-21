import { ClientRedis } from "./redis.client";

export class CacheProvider {

    constructor(private redisClient: ClientRedis) {}

    public async get<T>(key: string): Promise<T | null> {
        const data = await this.redisClient.client.get(key);

        if (!data){
            return null;
        }

        return JSON.parse(data) as T;
    }

    public async set<T>(key: string, value: T, ttlSeconds?: number): Promise<void> {
        await this.redisClient.client.set(key, JSON.stringify(value), {
            EX: ttlSeconds,
        });
    }
}