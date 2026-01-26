import { createClient } from "redis"

export const redis = await createClient()
   .on("error", (err) => console.log("Redis Client Error", err))
   .connect();

const STREAM_NAME = "uptiq:websites";

interface website {
   url: string;
   id: string;
}

async function xAdd({ url, id }: website) {
   await redis.xAdd(STREAM_NAME, "*", {
      url,
      id
   })
}

export async function xAddBulk(websites: website[]) {
   for (let i = 0; i < websites.length; i++) {

      await xAdd({
         id: websites[i]!.id,
         url: websites[i]!.url
      })
   }
}


