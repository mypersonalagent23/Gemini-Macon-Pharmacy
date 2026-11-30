import Image from "next/image";
import { PHARMACY } from "@/lib/pharmacy";

export function PharmacistPhoto() {
  return (
    <div className="photo-frame photo-frame--portrait photo-frame--image">
      <Image
        src="/images/vijay-patel.png"
        alt={`${PHARMACY.pharmacistName}, pharmacist at ${PHARMACY.name}`}
        fill
        sizes="(max-width: 960px) 100vw, 420px"
      />
    </div>
  );
}
