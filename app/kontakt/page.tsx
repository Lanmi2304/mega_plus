import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Image from "next/image";
import info from "@/lib/config/index";

const font = Archivo({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktirajte arhitektonski biro MEGAPLUS.",
};

export default function Contact() {
  return (
    <main className="flex flex-col items-start bg-white px-6 text-[#1E367B] md:flex-row md:items-end">
      <div className="h-[50vh] w-full md:h-[75vh] md:w-1/2">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2830.182646689315!2d20.468579875722707!3d44.817843576332486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a7ab9e2d781dd%3A0xae7bbabf3a6edd4f!2sGunduli%C4%87ev%20venac%205%2C%20Beograd%2011000!5e0!3m2!1sen!2srs!4v1797984486634!5m2!1sen!2srs"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>
      <div className="mt-6 mb-6 md:mt-0 md:ml-20 md:w-1/2">
        <h2 className="text-left text-xl font-bold tracking-wide text-[#1E367B] uppercase">
          / Adresa:
        </h2>
        <p className="mb-4 leading-snug tracking-wide">
          {info.address.street}, <br />
          {info.address.zipCode} {info.address.city}, {info.address.country}
        </p>
        <h2 className="text-left text-xl font-bold tracking-wide text-[#1E367B] uppercase">
          / Broj telefona:
        </h2>
        <div className="mb-4 flex flex-col leading-snug tracking-wide">
          {info.mobile_phones.map((phone: string, index: number) => (
            <a
              key={index}
              href={`tel:${phone}`}
              className="leading-snug tracking-wide text-[#1E367B] hover:text-[#FF6B6B]"
            >
              {phone}
            </a>
          ))}
        </div>
        <h2 className="text-left text-xl font-bold tracking-wide text-[#1E367B] uppercase">
          / Email:
        </h2>
        <p className="leading-snug tracking-wide">
          <a
            href={`mailto:${info.email}`}
            className="leading-snug tracking-wide text-[#1E367B] hover:text-[#FF6B6B]"
          >
            {info.email}
          </a>
        </p>
      </div>
    </main>
  );
}
