import React from "react";
import Image from "next/image";
import { FaMapLocationDot } from "react-icons/fa6";
import type { PyLannaEvent } from "@/data/events";

interface EventLocationProps {
	venue: PyLannaEvent["venue"];
}

const EventLocation: React.FC<EventLocationProps> = ({ venue }) => (
	<section
		id="getting-there"
		aria-labelledby="location-heading"
		className="max-w-5xl mx-auto mt-12 scroll-mt-20"
	>
		<h2
			id="location-heading"
			className="text-2xl md:text-3xl font-extrabold text-wine-berry-950 dark:text-cream-can-300"
		>
			Getting there
		</h2>

		<div className="mt-4 grid gap-6 rounded-2xl bg-white dark:bg-neutral-900 ring-2 ring-wine-berry-950 dark:ring-neutral-600 p-5 md:p-8 md:grid-cols-2">
			<div className="text-neutral-800 dark:text-neutral-200">
				{venue.room && (
					<p className="text-xl md:text-2xl font-extrabold text-wine-berry-950 dark:text-cream-can-300">
						{venue.room}
					</p>
				)}
				<p className="mt-2 font-semibold">{venue.name}</p>
				{venue.address && <p>{venue.address}</p>}

				{venue.directions && (
					<ol className="mt-5 list-decimal space-y-2 pl-5">
						{venue.directions.map((step) => (
							<li key={step}>{step}</li>
						))}
					</ol>
				)}

				<a
					href={venue.mapUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold text-wine-berry-950 dark:text-cream-can-200 ring-2 ring-cream-can-300 hover:scale-105 transition"
				>
					<FaMapLocationDot aria-hidden />
					<span>Open in Google Maps</span>
				</a>
			</div>

			{venue.routeMap && (
				<figure>
					<a
						href={venue.routeMap.src}
						target="_blank"
						rel="noopener noreferrer"
					>
						<Image
							src={venue.routeMap.src}
							alt={venue.routeMap.alt}
							width={venue.routeMap.width}
							height={venue.routeMap.height}
							sizes="(min-width: 768px) 480px, 100vw"
							className="w-full h-auto rounded-xl ring-1 ring-neutral-300"
						/>
					</a>
					<figcaption className="mt-2 text-center text-sm text-neutral-500 dark:text-neutral-400">
						Tap the map to see it full size
					</figcaption>
				</figure>
			)}
		</div>
	</section>
);

export default EventLocation;
