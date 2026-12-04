"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import travelData from "../../content/travel.json";
import styles from "./TravelGlobe.module.css";
import SectionLabel from "../UI/SectionLabel";

const MapGlobe = dynamic(() => import("./MapGlobe"), { ssr: false });

export default function TravelGlobe() {
  return (
    <section className={styles.section} aria-label="Places I've traveled">
      <SectionLabel title={travelData.sectionTitle} />

      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.heading}>
            {travelData.heading} <span className={styles.headingAccent}>{travelData.headingAccent}</span>
          </h2>
          <ul className={styles.locationList}>
            {travelData.locations.map((loc) => (
              <li key={loc.id}>
                <Link href={`/travel/${loc.id}`} className={styles.locationItem}>
                  {loc.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.globeWrap}>
          <MapGlobe
            locations={travelData.locations}
            arcs={travelData.arcs}
            accentColor={travelData.arcColor}
            center={[80, 22]}
            zoom={2.6}
          />
        </div>
      </div>
    </section>
  );
}
