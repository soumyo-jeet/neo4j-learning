import React from 'react'
import { getNotConnectedUsers } from '../neo4j.actions'

export default async function Show() {
    const res = await getNotConnectedUsers("Samajdar") 

  return (
    <div className="flex min-h-screen items-center justify-center gap-52 flex-row">
        <ul>
            {
                res.map((r) => {
                    return (
                        <div id={r.name}>
                        <h1>{r.name}</h1>
                        </div>
                    )
                })
            }

        </ul>
    </div>
  )
}