import type { Venue, Court, Surface } from "@/lib/domain/types";

const court = (id: string, name: string, surface: Surface, isIndoor: boolean, aed: number): Court => ({
  id, name, surface, isIndoor, pricePerHour: aed * 100,
});

// Unsplash padel / sport court imagery (loads on deploy).
const cover = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;

export const venues: Venue[] = [
  {
    id: "v1", name: "ABS Padel — Dubai Sports City", area: "Dubai Sports City",
    lat: 25.037, lng: 55.218, coverUrl: cover("photo-1554068865-24cecd4e34b8"),
    rating: 4.8, ratingCount: 312, amenities: ["Pro shop", "Café", "Showers", "Parking"], distanceKm: 3.2,
    courts: [court("v1c1", "Centre Court", "glass", true, 220), court("v1c2", "Court 2", "panoramic", true, 200), court("v1c3", "Court 3", "panoramic", false, 160)],
  },
  {
    id: "v2", name: "ABS Padel — JLT", area: "Jumeirah Lake Towers",
    lat: 25.069, lng: 55.143, coverUrl: cover("photo-1626224583764-f87db24ac4ea"),
    rating: 4.7, ratingCount: 248, amenities: ["Café", "Showers", "Lockers"], distanceKm: 5.6,
    courts: [court("v2c1", "Glass Arena", "glass", true, 240), court("v2c2", "Court B", "panoramic", false, 170)],
  },
  {
    id: "v3", name: "ABS Padel — Al Quoz", area: "Al Quoz",
    lat: 25.143, lng: 55.234, coverUrl: cover("photo-1599474924187-334a4ae5bd3c"),
    rating: 4.6, ratingCount: 190, amenities: ["Parking", "Showers"], distanceKm: 7.1,
    courts: [court("v3c1", "Warehouse 1", "panoramic", true, 180), court("v3c2", "Warehouse 2", "panoramic", true, 180), court("v3c3", "Outdoor 1", "hardcourt", false, 140)],
  },
  {
    id: "v4", name: "ABS Padel — Business Bay", area: "Business Bay",
    lat: 25.186, lng: 55.272, coverUrl: cover("photo-1610631066894-62452ccb927c"),
    rating: 4.9, ratingCount: 401, amenities: ["Pro shop", "Café", "Showers", "Valet"], distanceKm: 8.9,
    courts: [court("v4c1", "Skyline Court", "glass", true, 260), court("v4c2", "Court 2", "glass", true, 230)],
  },
  {
    id: "v5", name: "ABS Padel — Dubai Marina", area: "Dubai Marina",
    lat: 25.080, lng: 55.140, coverUrl: cover("photo-1521412644187-c49fa049e84d"),
    rating: 4.7, ratingCount: 276, amenities: ["Café", "Lockers", "Parking"], distanceKm: 6.3,
    courts: [court("v5c1", "Marina 1", "panoramic", false, 190), court("v5c2", "Marina 2", "panoramic", false, 190)],
  },
  {
    id: "v6", name: "ABS Padel — Mirdif", area: "Mirdif",
    lat: 25.217, lng: 55.408, coverUrl: cover("photo-1595435934249-5df7ed86e1c0"),
    rating: 4.5, ratingCount: 134, amenities: ["Parking", "Showers"], distanceKm: 12.4,
    courts: [court("v6c1", "Court 1", "panoramic", true, 150), court("v6c2", "Court 2", "hardcourt", false, 120)],
  },
];

export const venueById = (id: string) => venues.find((v) => v.id === id);
export const allCourts = venues.flatMap((v) => v.courts.map((c) => ({ ...c, venueId: v.id, venueName: v.name })));
