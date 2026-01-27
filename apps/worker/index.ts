// do a bulk db upload after hitting the sites
import { xAckBulk, xReadGroup } from "@repo/redis-streams/redisClient"

const REGION_ID = process.env.REGION_ID;
const WORKER_ID = process.env.WORKER_ID;


async function worker() {

   if (!REGION_ID || !WORKER_ID) {
      console.log("missing worker or region id");
      return;
   }
   while (true) {
      const response = await xReadGroup(REGION_ID, WORKER_ID)
      console.log("response of xReadGroup", response)

      xAckBulk(REGION_ID, response.map(({ id }) => id))

   }

}
worker()
