import { Suspense } from "react";
import TicketList from "./TicketList";
import Loading from "../loading";
import Link from "next/link";

export default function Tickets() {
    return (
        <main>
            <nav className="justify-between">
                <div>
                    <h2>Tickets</h2>
                    <p><small>Currently open tickets.</small></p>
                </div>
                <button className="bg-blue-500"><Link className="text-white" href="/tickets/create">Create ticket</Link></button>
            </nav>
            
            <Suspense fallback={<Loading />}>
                <TicketList />
            </Suspense>
        </main>
    )
}