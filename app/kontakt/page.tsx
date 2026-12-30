import type { Metadata } from "next";
import info from "@/lib/config/index";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktirajte arhitektonski biro MEGAPLUS.",
};

export default function Contact() {
  return (
    <main
      className={`grid grid-cols-1 gap-x-[4.8vw] gap-y-6 bg-white px-6 text-[#1E367B] md:grid-cols-2 md:items-end`}
    >
      <div className="h-[50vh] min-w-0 md:h-[75vh]">
        <iframe
          title="Mapa: Gundulićev venac 5, Beograd"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2830.182646689315!2d20.468579875722707!3d44.817843576332486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a7ab9e2d781dd%3A0xae7bbabf3a6edd4f!2sGunduli%C4%87ev%20venac%205%2C%20Beograd%2011000!5e0!3m2!1sen!2srs!4v1797984486634!5m2!1sen!2srs"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      <div className="min-w-0">
        <h2 className="text-xl font-bold tracking-wide uppercase">/ Adresa:</h2>
        <p className="mb-4 leading-snug tracking-wide">
          {info.address.street}, <br />
          {info.address.zipCode} {info.address.city}, {info.address.country}
        </p>

        <h2 className="text-xl font-bold tracking-wide uppercase">
          / Broj telefona:
        </h2>
        <div className="mb-4 flex flex-col items-start leading-snug tracking-wide">
          {info.mobile_phones.map((phone: string) => (
            <a
              key={phone}
              href={`tel:${phone}`}
              className="hover:text-[#FF6B6B]"
            >
              {phone}
            </a>
          ))}
        </div>

        <h2 className="text-xl font-bold tracking-wide uppercase">/ Email:</h2>
        <p className="leading-snug tracking-wide">
          <a href={`mailto:${info.email}`} className="hover:text-[#FF6B6B]">
            {info.email}
          </a>
        </p>
      </div>
    </main>
  );
}
