'use client';

import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";
import type { Event } from "@/lib/constants";

const EventCard = ({title, image, slug, location, date, time}: Event) => {
    return ( 
        <Link
            href={`/events/${slug}`}
            id="event-card"
            onClick={() => {
                if (posthog.__loaded) posthog.capture("featured_event_clicked", { event_slug: slug });
            }}
        >
            <Image src={image} alt={title} width={410} height={300} className="poster" />

            <div className="flex flex-row gap-2">
                <Image src="/icons/pin.svg" width={14} height={14} alt="Location" /> 
                <p>{location}</p>
            </div>

            <p className="title">{title}</p>

            <div className="date flex gap-5">
                <div className="flex flex-row gap-1">
                    <Image src="/icons/calendar.svg" width={14} height={14} alt="date" />
                    <p>{date}</p>
                </div>
                <div className="flex flex-row gap-1">
                    <Image src="/icons/clock.svg" width={14} height={14} alt="time" />
                    <p>{time}</p>
                </div>
            </div>
        </Link>
     );
}
 
export default EventCard;