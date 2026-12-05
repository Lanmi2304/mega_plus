export default function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-300 px-4 py-8 text-sm text-neutral-600 dark:border-neutral-700 dark:text-neutral-400 sm:px-8">
      <address className="not-italic">
        Tržaška cesta 2, 1000 Ljubljana ·{" "}
        <a className="underline underline-offset-4" href="mailto:info@pocivasekpetranovic.si">info@pocivasekpetranovic.si</a> ·{" "}
        <a className="underline underline-offset-4" href="tel:+38659021116">+386 (0)59 021 116</a>
      </address>
      <p className="mt-2 flex gap-4">
        <a className="underline underline-offset-4" href="https://www.facebook.com/arhitekti.pocivasek.petranovic/" target="_blank" rel="noopener noreferrer">Facebook</a>
        <a className="underline underline-offset-4" href="https://www.instagram.com/arhitekti_pocivasek_petranovic/" target="_blank" rel="noopener noreferrer">Instagram</a>
      </p>
    </footer>
  );
}
