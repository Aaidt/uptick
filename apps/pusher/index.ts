import { xAddBulk } from "@repo/redis-streams/redisClient"
import { prismaClient } from "@repo/store/prismaClient"

interface website {
   id: string,
   url: string
}

async function pusher() {

   try {
      const websites = await prismaClient.website.findMany({
         select: {
            url: true,
            id: true
         }
      })

      await xAddBulk(
         websites.map(w => ({
            id: w.id,
            url: w.url,
         }))
      );

   } catch (e) {
      console.log("Error fetching websites: ", e)
   }

}

setInterval(() => {
   pusher();
}, 3 * 60 * 1000)

