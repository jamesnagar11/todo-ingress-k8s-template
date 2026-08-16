import prisma from "@/lib/prisma";
import Image from "next/image";
import { Form } from "./components/Form";

export default async function Home() {
  const users = await prisma.user.findMany();

  return (
    <div>
      Home Page
       {
        users.map(user => (
          <div key={user.id}>
            <div>
              <div>Name: {user.name}</div>
              <div>Email: {user.email}</div>
            </div>
          </div>
        ))
       }
       <div className="flex justify-center items-center">
          <Form/>
       </div>
    </div>
  )
}
