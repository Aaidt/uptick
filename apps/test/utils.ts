import axios from "axios"

const BACKEND_URL = "http://localhost:3000"

export async function createUser(): Promise<{ id: string, jwt: string }> {
   const USER_NAME = Math.random().toString()

   const response1 = await axios.post(`${BACKEND_URL}/user/signup`, {
      username: USER_NAME,
      password: "password"
   })

   const response2 = await axios.post(`${BACKEND_URL}/user/login`, {
      username: USER_NAME,
      password: "password"
   })

   console.log("response1", response1)
   console.log("response2", response2)

   return {
      id: response1.data.user.id,
      jwt: response2.data.token
   }
}

createUser()
