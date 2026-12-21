const whatsappUrl =
  "https://wa.me/905436268969?text=Merhaba%20Ard%C4%B1%C3%A7%2C%20tasar%C4%B1m%20ve%20%C3%BCretim%20projem%20hakk%C4%B1nda%20g%C3%B6r%C3%BC%C5%9Fmek%20istiyorum";

export function FloatingWhatsAppButton() {
  return (
    <div className="quick-contact" role="group" aria-label="Ardıç ile hızlı iletişim">
      <a data-track-location="floating" href="tel:+905436268969" aria-label="Ardıç’ı ara 0543 626 89 69">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round"><path d="M4 3h4l2 5-2 2q2 4 6 6l2-2 5 2v4q0 1-2 1C11 21 3 13 3 5q0-2 1-2Z"/></svg>
        Hemen ara
      </a>
      <a href={whatsappUrl} target="_blank" rel="noreferrer" data-track-location="floating">
      <span
        aria-hidden="true"
        className="inline-flex h-6 w-6 items-center justify-center"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a9 9 0 0 1-13.2 8L3 21l1.5-4.8A9 9 0 1 1 21 11.5Z" />
          <path d="M8 7.5c.5 4 4.5 8 8.5 8l1-2.2-3-1.3-1.1 1.2a9 9 0 0 1-3.6-3.6L11 8.5l-1.3-3Z" />
        </svg>
      </span>
        WhatsApp
      </a>
    </div>
  );
}
