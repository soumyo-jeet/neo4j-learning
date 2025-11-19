"use client"

import { redirect } from "next/navigation"


export default function Home() {
  const onClickHandler1 = () => {
    redirect('/user_create')
  }

  const onClickHandler2 = () => {
    redirect('/users_no_connection')
  }

  return (
    <div className="flex min-h-screen items-center justify-center gap-52">
      <button onClick={onClickHandler1}>Create User</button>
      <button onClick={onClickHandler2}>Find User</button>

    </div>
  );
}