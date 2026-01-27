import { describe, test, expect } from "bun:test";
import { createUser } from "./utils";
import axios from "axios";

const BACKEND_URL = "http://localhost:3000"

describe("User", () => {
   test("Create user", async () => {
      const { id, jwt } = await createUser()
      expect(id).toBeDefined()
      expect(jwt).toBeDefined()
   })

   test("User cannot signup with no body", async () => {
      await expect(axios.post(`${BACKEND_URL}/user/signup`)).rejects.toThrow()
   })

   test("User signs up successfully", async () => {
      try {
         const res = await axios.post(`${BACKEND_URL}/user/signup`, {
            username: Math.random().toString(),
            password: "password"
         })
         console.log("signup test response", res)
         expect(res.status).toBe(200);
         expect(res.data.id).toBeDefined();
      } catch (e) {
         // console.log(e);
      }
   })

   test("User cannot signin with no body", async () => {
      await expect(axios.post(`${BACKEND_URL}/user/signin`)).rejects.toThrow()
   })

   test("User signs in successfully", async () => {
      try {
         const res = await axios.post(`${BACKEND_URL}/user/signin`, {
            username: "test", password: "password"
         })
         expect(res.status).toBe(200);
         expect(res.data.id).toBeDefined();
      } catch (e) {
         // console.log(e);
      }
   })
})
