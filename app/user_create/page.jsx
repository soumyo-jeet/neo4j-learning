import { redirect } from "next/navigation"
import { createUser } from "../neo4j.actions.js"

export default async function Create() {
    const newUser = {
        applicationId: 456789,
        email: "example.com",
        name: "Soumyojeet"
    }
    const user = await createUser(newUser)
    console.log(user)
    redirect('/')
}