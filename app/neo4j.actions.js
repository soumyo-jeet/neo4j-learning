import {getDriver} from "../db/index.js"

export const createUser = async (user) => {
    const { applicationId, email, name } = user
    const driver = getDriver()

    const res = await driver.executeQuery(
        `CREATE (u:User {applicationId: $applicationId, email: $email, name: $name}) RETURN u`,
        {applicationId, email, name}
    )

    const newUser = res.records[0].get('u').properties
    console.log(newUser)
    return newUser
}


export const getUserByName = async (name) => {
    const driver = getDriver()

    const res = await driver.executeQuery(
        `MATCH (u: User {name: $name}) RETURN u`,
        {name}
    )
    console.log(res)
}


export const getNotConnectedUsers = async (name) => {
    const driver = getDriver()

    const res = await driver.executeQuery(
        `MATCH (cu: User { name: $name }) MATCH (ou: User) WHERE NOT (cu)-[:title]->(ou) AND cu <> ou RETURN ou`,
        {name}
    )

    const users = res.records.map((record) => record.get('ou').properties)
    return users
}


export const makeConnections = async (name_, name) => {
    const driver = getDriver()

    await driver.executeQuery(
        `MATCH (u: User {name: $name_}) MATCH (ou: User {name: $name}) CREATE (u)-[:title]->(ou)`,
        {name_, name}
    )
}