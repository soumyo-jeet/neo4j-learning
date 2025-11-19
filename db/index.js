import neo4j from "neo4j-driver";

let driverInstance = null;

export function getDriver() {
  if (!driverInstance) {
    const URI = process.env.NEO4J_URI;
    const USER = process.env.NEO4J_USERNAME;
    const PASSWORD = process.env.NEO4J_PASSWORD;

    if (!URI) throw new Error("NEO4J_URI missing");
    if (!USER) throw new Error("NEO4J_USERNAME missing");
    if (!PASSWORD) throw new Error("NEO4J_PASSWORD missing");

    driverInstance = neo4j.driver(
      URI,
      neo4j.auth.basic(USER, PASSWORD)
    );
  }

  return driverInstance;
}
