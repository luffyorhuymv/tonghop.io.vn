import { Metadata } from "next";
import EventsContent from "./EventsContent";

export const metadata: Metadata = {
  title: "Sự kiện",
  description: "Các sự kiện công nghệ, workshop và networking đáng chú ý sắp tới.",
  openGraph: {
    title: "Sự kiện | MultiHub",
    description: "Các sự kiện công nghệ và workshop đáng chú ý.",
    type: "website",
  },
};

export default function EventsPage() {
  return <EventsContent />;
}
