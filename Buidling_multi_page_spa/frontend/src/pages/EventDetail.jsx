import { redirect, useParams, useRouteLoaderData } from "react-router-dom"
import EventItem from "../components/EventItem";

export default function EventDetail() {
    const params = useParams();
    const data = useRouteLoaderData('event-detail')
    return (
        <>
            <EventItem event={data.event} />
        </>
    )
}

async function loadEvents() {
    const response = await fetch('http://localhost:8080/events');

    if (!response.ok) {
        // return{ isError: true, message: 'Could not fetch events. '}
        // throw new Response(JSON.stringify({message: "Could not fetch events"}), {status:500})
        return json({ message: 'Could not fetch events.' }, { status: 500 })

    } else {
        const resData = await response.json()
        return resData.events

    }

}

export async function loader({ request, params }) {
    const id = params.eventId;
    const response = await fetch('http://localhost:8080/events/' + id);
    if (!response.ok) {
        throw json({ message: 'Could not fetch details for event' }, { status: 500 })
    } else {
        return response;
    }

}
export async function action({ params, request }) {
    const eventId = params.eventId;
    const response = await fetch('http://localhost:8080/events/' + eventId, {
        method: request.method,
    });

    if (!response.ok) {
        throw json({ message: 'Could not delete event' }, { status: 500 });
    }


    return redirect('/events');
}