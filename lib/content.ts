import {
  Clock,
  Gauge,
  Handshake,
  MapPinned,
  MessageSquare,
  Package,
  Route,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * All site images in one place. To replace a placeholder, drop your photo in /public/images
 * (JPG or WebP, ~1600px wide) and update the `src` here. Keep the alt text descriptive.
 */
export const images = {
  // Stock photos from Unsplash (free under the Unsplash License). Replace with your own fleet photos when available.
  hero: {
    src: "/images/hero-truck.webp",
    alt: "Semi truck with headlights on, driving down the highway at dusk",
    width: 1600,
    height: 1200,
  },
  about: {
    src: "/images/about-story.webp",
    alt: "Dry van trucks on an open highway through the mountains",
    width: 1200,
    height: 900,
  },
  drivers: {
    src: "/images/drivers.webp",
    alt: "Truck driver leaning out of the cab window talking with a yard worker",
    width: 1200,
    height: 900,
  },
  safety: {
    src: "/images/safety.webp",
    alt: "Semi truck with the hood open for an engine inspection",
    width: 1200,
    height: 900,
  },
  services: {
    src: "/images/services.webp",
    alt: "Semi truck hauling a dry van trailer on a mountain highway",
    width: 1200,
    height: 900,
  },
  coverage: {
    src: "/images/coverage-map.svg",
    alt: "Map of the SOLOYMI INC service area",
    width: 1200,
    height: 760,
  },
} as const;

/** Background photos for the hero banner at the top of each inner page (1920×800). */
export const pageHeroImages = {
  about: {
    src: "/images/hero-about.webp",
    alt: "Row of semi trucks parked at a truck stop",
  },
  services: {
    src: "/images/hero-services.webp",
    alt: "Semi truck hauling a dry van trailer on a mountain highway",
  },
  drivers: {
    src: "/images/hero-drivers.webp",
    alt: "Dry van trailer on the highway at sunset",
  },
  safety: {
    src: "/images/hero-safety.webp",
    alt: "Truck headlights on a dark road at night",
  },
  contact: {
    src: "/images/hero-contact-truck.webp",
    alt: "White semi truck with a refrigerated trailer parked by the road",
  },
} as const;

/** Background photo for the home page hero (1920×1000). */
export const homeHeroImage = {
  src: "/images/hero-home.webp",
  alt: "Semi truck with headlights on, driving down the highway at dusk",
} as const;

export type Service = {
  id: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "dry-van",
    name: "Dry Van",
    icon: Package,
    summary: "Full truckload dry van capacity for palletized, boxed, and floor-loaded freight.",
    description:
      "Our core service. Enclosed dry van trailers keep general freight protected from weather and road debris from pickup to delivery. We handle palletized, boxed, and floor-loaded freight, with drivers who secure every load properly.",
    points: [
      "Trailer type: 53' enclosed dry van",
      "Full truckload (FTL) shipments",
      "Load securement checked before departure",
      "Clear appointment scheduling and updates",
    ],
  },
  {
    id: "expedited",
    name: "Expedited Freight",
    icon: Zap,
    summary: "Time-critical loads moved with priority planning and frequent check-ins.",
    description:
      "When a shipment can't wait, we plan the route, driver hours, and timing around your deadline. You get frequent status updates and a single point of contact until the load is delivered.",
    points: [
      "Priority dispatch for time-sensitive freight",
      "Pickup availability checked before we commit to a deadline",
      "Proactive updates at every milestone",
      "One dispatcher from booking to delivery",
    ],
  },
  {
    id: "otr",
    name: "OTR / Long Haul",
    icon: Route,
    summary: "Coast-to-coast and multi-state lanes with consistent, professional drivers.",
    description:
      "Over-the-road service for long-distance freight across state lines. Our drivers plan Hours-of-Service compliant routes so your freight keeps moving safely and arrives when promised.",
    points: [
      "Multi-state and cross-country lanes",
      "Hours-of-Service compliant trip planning",
      "Pickup, in-transit, and delivery updates",
      "Long-haul lanes across the lower 48 states",
    ],
  },
  {
    id: "regional",
    name: "Regional",
    icon: MapPinned,
    summary: "Reliable regional runs that keep your supply chain moving close to home.",
    description:
      "Regional service for shorter, repeat runs across the Midwest. Shorter transit times and drivers who know the area mean fewer surprises at the dock.",
    points: [
      "Region served: Illinois and the greater Midwest",
      "Efficient short- and mid-haul runs",
      "Drivers familiar with local facilities",
      "Flexible pickup scheduling",
    ],
  },
  {
    id: "dedicated",
    name: "Dedicated Lanes",
    icon: Handshake,
    summary: "Committed capacity on your recurring lanes, with drivers who know your freight.",
    description:
      "For shippers and brokers with repeat freight, a dedicated lane gives you committed trucks on a schedule you can count on. The same drivers learn your facilities, your people, and your requirements.",
    points: [
      "Committed capacity on recurring lanes",
      "Consistent drivers and equipment",
      "Predictable pricing for planned volume",
      "Regular performance check-ins",
    ],
  },
];

export const whyUs: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    text: "Safety guides every decision, from hiring and training to maintenance and trip planning.",
  },
  {
    icon: Clock,
    title: "On-Time Focus",
    text: "We plan realistic schedules and work them hard, so your freight shows up when we said it would.",
  },
  {
    icon: MessageSquare,
    title: "Clear Communication",
    text: "Updates at pickup, in transit, and at delivery. If something changes, you hear it from us first.",
  },
  {
    icon: Truck,
    title: "Professional Drivers",
    text: "Experienced CDL-A drivers who treat your freight, your customers, and your docks with respect.",
  },
  {
    icon: Wrench,
    title: "Maintained Equipment",
    text: "Routine inspections and preventive maintenance help keep breakdowns and delays off your load.",
  },
  {
    icon: Gauge,
    title: "Easy to Work With",
    text: "Fast quotes, straightforward paperwork, and a dispatcher who answers the phone.",
  },
];
