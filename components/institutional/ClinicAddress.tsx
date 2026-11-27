import { clinic } from "@/lib/site";

/** Endereço da Relive em duas linhas, como no original (/agendar e /relive-med-clinic). */
export function ClinicAddress() {
  const { street, neighborhood, city, state } = clinic.address;
  return (
    <span>
      {street}
      <br />
      {neighborhood} — {city}/{state}
    </span>
  );
}
