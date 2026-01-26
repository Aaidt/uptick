import express from "express";
import { prismaClient } from "@repo/store/prismaClient";
import { hash, compare } from "bcrypt";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());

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

      res.json({
         success: "true", user: user
      });
   } catch (e) {
      console.log("Error signing up: ", e);
   }
})

app.post("/login", async (req, res) => {
   const { username, password } = req.body;

   try {
      const user = await prismaClient.user.findUnique({
         where: {
            username
         }
      });

      const passwordMatch = await compare(password, user.password);
      const token = jwt.sign({
         id: user.id
      }, JWT_SECRET)

      if (passwordMatch) {
         res.json({
            success: "true",
            token
         });
      } else {
         res.json({
            success: "false"
         });
      }
   } catch (e) {
      console.log("Error logging in: ", e);
   }
})

app.post("/websites", async (req, res) => {
   const { url, region } = req.body;
   const user_id = req.user_id

   try {
      const website = await prismaClient.website.create({
         data: {
            url,
            region,
            user: { connect: { id: user_id } }
         }
      });
      res.json({
         success: "true",
         website
      });
   } catch (e) {
      console.log("Error creating website: ", e);
   }
})

app.get("/status/:website_id", async (req, res) => {
   const { website_id } = req.params;

   try {
      const status = await prismaClient.website.findUnique({
         where: { id: website_id },
         include: { status: { orderBy: { created_at: "desc" } } }
      })

      res.status(200).json({
         success: "true",
         status
      });
   } catch (e) {
      console.log("Error getting status: ", e);
   }
})

app.listen(3000, () => {
   console.log("Listening on port 3000");
});

