export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/256761411120"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Baraji on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 bg-[#25D366] px-5 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-emerald-900/30 transition hover:bg-emerald-600"
    >
      <svg viewBox="0 0 32 32" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M19.11 17.39c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.6.13-.18.27-.7.88-.85 1.06-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.41.12-.55.13-.13.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.83-1.99-.22-.53-.44-.45-.6-.46h-.51c-.18 0-.47.07-.71.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.78.13.18 1.9 2.9 4.6 4.06.64.28 1.14.44 1.53.57.64.2 1.23.17 1.69.1.52-.08 1.6-.65 1.83-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31zm-3.06 6.1h-.01a8.05 8.05 0 0 1-4.1-1.12l-.29-.17-2.43.64.65-2.37-.19-.3a8.07 8.07 0 1 1 6.37 3.32zm6.87-15.07A10.35 10.35 0 0 0 4.4 19.78L3 25l5.34-1.4a10.34 10.34 0 0 0 4.95 1.26h.01a10.35 10.35 0 0 0 7.32-17.65z" />
      </svg>
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}
