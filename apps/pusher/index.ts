import { xAddBulk } from "@repo/redis-streams/redisClient"
import { prismaClient } from "@repo/store/prismaClient"

async function pusher() {

   try {
      const websites = await prismaClient.website.findMany({
         select: {
            url: true,
            id: true
         }
      })
      console.log(websites.length)

      await xAddBulk(websites);

   } catch (e) {
      console.log("Error fetching websites: ", e)
   }
}

setInterval(() => {
   pusher();
}, 3 * 60 * 1000)

pusher();
