import express from "express";
import { prismaClient } from "@repo/store/prismaClient";
import { hash, compare } from "bcrypt";
import jwt from "jsonwebtoken";
import { middleware } from "./middleware";
import cors from "cors"

const app = express();
app.use(express.json());
app.use(cors());

const JWT_SECRET = process.env.JWT_SECRET as string;

app.post("/user/signup", async (req, res) => {
   const { username, password } = req.body;

   const hashedPassword = await hash(password, 10);
   try {
      const user = await prismaClient.user.create({
         data: {
            username,
            password: hashedPassword,
         },
      });

      res.status(200).json({
         success: "true", id: user.id
      });
   } catch (e) {
      res.status(500).json({
         message: "User already exists"
      })
      console.log("Error signing up: ", e);
   }
})

app.post("/user/login", async (req, res) => {
   const { username, password } = req.body;

   try {
      const user = await prismaClient.user.findUnique({
         where: {
            username
         }
      });
      if (!user) {
         res.status(401).json({
            success: "false",
            message: "Invalid credentials"
         });
         return
      }

      const passwordMatch = await compare(password, user.password);
      const token = jwt.sign({
         id: user.id
      }, JWT_SECRET)

      if (passwordMatch) {
         res.status(200).json({
            success: "true",
            token
         });
      } else {
         res.json({
            success: "false"
         });
         return
      }
   } catch (e) {
      res.status(500).json({
         message: "Something went wrong while logging in..."
      })
      console.log("Error logging in: ", e);
   }
})

app.post("/websites", middleware, async (req, res) => {
   const { url } = req.body;
   const user_id = req.user_id

   if (!url) {
      res.status(400).json({
         success: "false",
         message: "Missing url"
      });
      return
   }

   try {
      const website = await prismaClient.website.create({
         data: {
            url: url,
            user_id: user_id!
         }
      });
      res.status(200).json({
         success: "true",
         id: website.id
      });
   } catch (e) {
      res.status(500).json({
         message: "Something went wrong while creating website..."
      })
      console.log("Error creating website: ", e);
   }
})

app.get("/websites", middleware, async (req, res) => {
   const user_id = req.user_id;

   try {
      const websites = await prismaClient.website.findMany({
         where: {
            user_id: user_id
         },
         include: {
           status: {
             take: 1,
             orderBy: { created_at: 'desc' }
           }
         }
      });

      res.status(200).json({
         success: "true",
         websites
      });
   } catch (e) {
      res.status(500).json({
         message: "Something went wrong while fetching websites..."
      });
      console.log("Error fetching websites: ", e);
   }
})


app.get("/status/:website_id", middleware, async (req, res) => {
   const website_id = req.params.website_id as string;
   if (!website_id) {
      res.status(400).json({
         success: "false",
         message: "Missing website_id"
      });
      return
   }

   try {
      const website = await prismaClient.website.findFirst({
         where: { user_id: req.user_id, id: website_id },
         include: { status: { orderBy: { created_at: "desc" } } }
      })

      res.status(200).json({
         success: "true",
         website
      });
   } catch (e) {
      res.status(500).json({
         message: "Something went wrong while getting status..."
      })
      console.log("Error getting status: ", e);
   }
})

app.listen(3000, () => {
   console.log("Listening on port 3000");
});

