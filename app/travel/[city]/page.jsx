import fs from "fs";
import path from "path";
import travelData from "../../../src/content/travel.json";
import TravelGalleryClient from "./TravelGalleryClient";

const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

function getPhotos(cityId) {
  const dir = path.join(process.cwd(), "public/images/travel", cityId);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => imageExtensions.includes(path.extname(f).toLowerCase()))
    .sort();
}

export function generateStaticParams() {
  return travelData.locations.map((loc) => ({ city: loc.id }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const location = travelData.locations.find((loc) => loc.id === city);
  if (!location) return { title: "Not Found" };
  return {
    title: `${location.label} — Travel Photos`,
    description: `Photo gallery from my trip to ${location.label}.`,
  };
}

export default async function TravelPage({ params }) {
  const { city } = await params;
  const location = travelData.locations.find((loc) => loc.id === city);
  if (!location) return <div>Location not found</div>;

  const photos = getPhotos(location.id);

  return <TravelGalleryClient location={location} photos={photos} />;
}
