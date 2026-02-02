"use client";

import { useState, useMemo } from "react";
import { Calendar, MapPin, Video, Building2, Radio, Clock } from "lucide-react";
import EventCard from "@/components/EventCard";
import { events } from "@/data";

const typeFilters = [
  { value: "all", label: "Tất cả" },
  { value: "online", label: "Online", icon: Video },
  { value: "offline", label: "Offline", icon: Building2 },
  { value: "hybrid", label: "Hybrid", icon: Radio },
];

export default function EventsContent() {
  const [selectedType, setSelectedType] = useState<string>("all");

  const filteredEvents = useMemo(() => {
    if (selectedType === "all") return events;
    return events.filter((e) => e.type === selectedType);
  }, [selectedType]);

  // Separate upcoming and past events
  const now = new Date();
  const upcomingEvents = filteredEvents.filter((e) => new Date(e.date) >= now);
  const pastEvents = filteredEvents.filter((e) => new Date(e.date) < now);

  // Stats
  const stats = useMemo(() => {
    const upcoming = events.filter((e) => new Date(e.date) >= now).length;
    const totalAttendees = events.reduce((acc, e) => acc + e.attendees, 0);
    return { upcoming, total: events.length, attendees: totalAttendees };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">Sự kiện</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
            Tham gia các sự kiện công nghệ, workshop và networking để mở rộng kiến thức và kết nốI cộng đồng
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3">
              <p className="text-3xl font-bold">{stats.upcoming}</p>
              <p className="text-sm text-white/80">Sự kiện sắp tới</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3">
              <p className="text-3xl font-bold">{stats.total}</p>
              <p className="text-sm text-white/80">Tổng sự kiện</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3">
              <p className="text-3xl font-bold">{stats.attendees.toLocaleString()}+</p>
              <p className="text-sm text-white/80">NgườI tham gia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {typeFilters.map((filter) => {
                const Icon = filter.icon;
                return (
                  <button
                    key={filter.value}
                    onClick={() => setSelectedType(filter.value)}
                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedType === filter.value
                        ? "bg-primary-600 text-white"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4 mr-2" />}
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 mb-8">
            <Calendar className="w-6 h-6 text-primary-600" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Sự kiện sắp tới
            </h2>
          </div>

          {upcomingEvents.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl">
              <Calendar className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                Không có sự kiện sắp tới trong danh mục này
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section className="py-12 bg-gray-100 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-2 mb-8">
              <Clock className="w-6 h-6 text-gray-500" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Sự kiện đã diễn ra
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 opacity-75">
              {pastEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-800 dark:to-primary-900 rounded-2xl p-8 lg:p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Bạn muốn tổ chức sự kiện?</h2>
            <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
              MultiHub hỗ trợ quảng bá sự kiện của bạn đến cộng đồng công nghệ và khởi nghiệp
            </p>
            <button className="inline-flex items-center px-6 py-3 bg-white text-primary-700 font-semibold rounded-full hover:bg-primary-50 transition-colors">
              Liên hệ hợp tác
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
