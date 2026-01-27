import { createClient } from "redis"

export const redis = await createClient()
   .on("error", (err) => console.log("Redis Client Error", err))
   .connect();

const STREAM_NAME = "uptiq:websites";

type websiteEvent = { url: string, id: string }


async function xAdd({ url, id }: websiteEvent) {
   await redis.xAdd(STREAM_NAME, "*", {
      url,
      id
   })
}

export async function xAddBulk(websites: websiteEvent[]) {
   await Promise.all(websites.map(w => {
      xAdd({ url: w.url, id: w.id })
   }))
}

async function xReadGroup() { }
