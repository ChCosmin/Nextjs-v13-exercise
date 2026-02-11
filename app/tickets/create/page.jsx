import React from 'react'
import CreateForm from './CreateForm'
import Link from 'next/link'

export default function CreateTicket() {
  return (
    <main>
      <nav><Link href="/tickets">&larr; Back</Link></nav>
      <h2 className="text-primary text-center">Add a New Ticket</h2>
      <CreateForm />
    </main>
  )
}
