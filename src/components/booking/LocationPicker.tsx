"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export interface LocatedResult {
  lat: number;
  lng: number;
  area?: string;
  landmark?: string;
  full?: string;
}

interface Props {
  lat: number | null | undefined;
  lng: number | null | undefined;
  onLocated: (r: LocatedResult) => void;
}

type Status = "idle" | "loading" | "ok" | "error";

export default function LocationPicker({ lat, lng, onLocated }: Props) {
  const [status, setStatus] = useState<Status>(lat != null ? "ok" : "idle");
  const [message, setMessage] = useState("");

  async function reverseGeocode(la: number, ln: number): Promise<Partial<LocatedResult>> {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${la}&lon=${ln}`, {
        headers: { Accept: "application/json" },
      });
      const d = await res.json();
      const a = d?.address ?? {};
      const area = a.suburb || a.neighbourhood || a.village || a.town || a.city_district || a.city || a.county || "";
      const landmark = a.road ? `Near ${a.road}` : "";
      return { area, landmark, full: d?.display_name };
    } catch {
      return {};
    }
  }

  function locate() {
    if (!navigator.geolocation) {
      setStatus("error");
      setMessage("Location isn't supported on this device — please type your address below.");
      return;
    }
    setStatus("loading");
    setMessage("Getting your location…");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const la = pos.coords.latitude;
        const ln = pos.coords.longitude;
        setStatus("ok");
        setMessage("Location found — fine-tune the address fields below.");
        const geo = await reverseGeocode(la, ln);
        onLocated({ lat: la, lng: ln, ...geo });
      },
      (err) => {
        setStatus("error");
        setMessage((err.code === 1 ? "Permission denied" : "Couldn't get your location") + " — please type your address below.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  const hasPin = lat != null && lng != null;
  const delta = 0.004;
  const bbox = hasPin ? `${lng! - delta},${lat! - delta},${lng! + delta},${lat! + delta}` : "";

  return (
    <div className="mb-2">
      <button type="button" onClick={locate} className="btn btn-outline mb-4 w-full">
        <Icon name="mapPin" size={16} />
        {hasPin ? "Update Current Location" : "Use Current Location"}
      </button>

      {status !== "idle" && (
        <p className={"mb-4 text-[13px] " + (status === "error" ? "text-error" : "text-on-surface-variant")}>{message}</p>
      )}

      {hasPin && (
        <div className="mb-2 overflow-hidden border border-outline-variant">
          <iframe
            title="Selected location"
            className="h-[210px] w-full grayscale"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`}
          />
        </div>
      )}
    </div>
  );
}
