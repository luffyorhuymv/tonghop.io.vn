"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, MapPin, Users, Video, Building2, Radio } from "lucide-react";
import { Event } from "@/types";
import { formatDate } from "@/lib/utils";

interface EventCardProps {
  event: Event;
}

const typeIcons = {
  online: Video,
  offline: Building2,
  hybrid: Radio,
};

const typeLabels = {
  online: "Online",
  offline: "Offline",
  hybrid: "Hybrid",
};

const typeColors = {
  online: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  offline: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  hybrid: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
};

export default function EventCard({ event }: EventCardProps) {
  const TypeIcon = typeIcons[event.type];
  const isPast = new Date(event.date) < new Date();
  const isFull = event.maxAttendees && event.attendees >= event.maxAttendees;

  return (
    <article className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={event.thumbnail}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full ${typeColors[event.type]}`}>
            <TypeIcon className="w-3 h-3 mr-1" />
            {typeLabels[event.type]}
          </span>
        </div>
        {isPast && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-full">
              Đã kết thúc
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-1">
          <Link href={`#event-${event.id}`}>{event.title}</Link>
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {event.description}
        </p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <Calendar className="w-4 h-4 mr-2 text-primary-600" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <Clock className="w-4 h-4 mr-2 text-primary-600" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <MapPin className="w-4 h-4 mr-2 text-primary-600" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <Users className="w-4 h-4 mr-2 text-primary-600" />
            <span>
              {event.attendees.toLocaleString()} ngườI tham gia
              {event.maxAttendees && ` / ${event.maxAttendees.toLocaleString()}`}
            </span>
          </div>
        </div>

        {/* Speakers */}
        <div className="flex items-center mb-4">
          <div className="flex -space-x-2">
            {event.speakers.slice(0, 3).map((speaker) => (
              <div
                key={speaker.id}
                className="relative w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 overflow-hidden"
                title={speaker.name}
              >
                <Image
                  src={speaker.avatar}
                  alt={speaker.name}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          {event.speakers.length > 3 && (
            <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
              +{event.speakers.length - 3} khác
            </span>
          )}
        </div>

        {/* Action Button */}
        <button
          disabled={isPast || !!isFull}
          className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
            isPast
              ? "bg-gray-100 text-gray-400 cursor-not-allowed dark:bg-gray-700"
              : isFull
              ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
              : "bg-primary-600 text-white hover:bg-primary-700"
          }`}
        >
          {isPast ? "Đã kết thúc" : isFull ? "Đã đầy" : "Đăng ký tham gia"}
        </button>
      </div>
    </article>
  );
}
