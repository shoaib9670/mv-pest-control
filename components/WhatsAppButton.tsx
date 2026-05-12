"use client";

import { site } from "@/lib/site";

export default function WhatsAppButton() {
  const msg = encodeURIComponent("Hi, I'd like to book a free pest control inspection.");
  const href = `https://wa.me/${site.whatsapp}?text=${msg}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-glow transition hover:scale-105"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.715.315-.688.747-1.032 1.49-1.032 2.473 0 1.075.42 2.193 1.118 3.01 1.318 1.578 3.054 2.74 4.974 3.526.588.244 1.232.315 1.832.315.315 0 .615-.043.916-.143.444-.143 1.547-.685 1.747-1.118.214-.487.214-.916.143-1.06-.054-.155-.302-.287-.487-.43Zm-2.405 8.65c-1.46 0-2.87-.402-4.077-1.118L8 25.6l1.318-3.84c-.788-1.232-1.232-2.685-1.232-4.232 0-4.464 3.526-8.103 7.847-8.103 4.32 0 7.847 3.625 7.847 8.103 0 4.464-3.526 8.103-7.847 8.103Zm0-17.97C11.46 7.886 7 12.49 7 18.103c0 1.747.444 3.482 1.232 5.014L7.043 27 11.59 25.83c1.46.788 3.054 1.232 4.704 1.232 5.244 0 9.704-4.604 9.704-10.215 0-5.612-4.464-10.216-9.704-10.216l.41-.745Z"/>
      </svg>
    </a>
  );
}
