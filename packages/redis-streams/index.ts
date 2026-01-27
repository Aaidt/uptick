import { createClient } from "redis"

export const redis = await createClient()
   .on("error", (err) => console.log("Redis Client Error", err))
   .connect();

const STREAM_NAME = "uptiq:website";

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

export async function xReadGroup(consumerGroup: string, workerId: string): Promise<any> {
   const res = await redis.xReadGroup(
      consumerGroup, workerId, {
      key: STREAM_NAME,
      id: ">"
   }, {
      'COUNT': 5
   }
   )

   console.log(res?.[0].messages)
   return res;
}

export async function xAck(consumerGroup: string, eventId: string) {
   const res = await redis.xAck(STREAM_NAME, consumerGroup, eventId);
   return res;
}
