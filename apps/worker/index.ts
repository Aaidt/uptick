// do a bulk db upload after hitting the sites
import { xAckBulk, xReadGroup } from "@repo/redis-streams/redisClient"
import { prismaClient } from "@repo/store/prismaClient";
import axios from "axios";

const REGION_ID = process.env.REGION_ID;
const WORKER_ID = process.env.WORKER_ID;

const BACKEND_URL = "http://localhost:3000"
async function worker() {

   if (!REGION_ID || !WORKER_ID) {
      console.log("missing worker or region id");
      return;
   }
   while (true) {
      const response = await xReadGroup(REGION_ID, WORKER_ID)
      console.log("response of xReadGroup", response)

      if (!response) {
         continue;
      }

      let promises = response.map(({ message }) => fetchWebsite(message.id, message.url))
      await Promise.all(promises)
      console.log(promises.length)

      xAckBulk(REGION_ID, response.map(({ id }) => id))
   }

}

async function fetchWebsite(websiteId: string, url: string) {
   if (!REGION_ID) {
      console.log("missing region_id")
      return
   }
   return new Promise<void>((resolve, reject) => {
      const startTime = Date.now();
      axios.get(url)
         .then(async () => {
            const endTime = Date.now();
            await prismaClient.website_status.create({
               data: {
                  status: "UP",
                  website_id: websiteId,
                  region_id: REGION_ID,
                  response_time_ms: endTime - startTime
               }
            })
            resolve();
         })
         .catch(async () => {
            const startTime = Date.now();
            axios.get(url)
               .then(async () => {
                  const endTime = Date.now();
                  await prismaClient.website_status.create({
                     data: {
                        status: "DOWN",
                        website_id: websiteId,
                        region_id: REGION_ID,
                        response_time_ms: endTime - startTime
                     }
                  })
                  resolve();
               })
         })
   })
}
worker()
