import { useState } from "react";

export default function Contact() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Enviando...");

    const formData = new FormData(event.target);
    formData.append(
      "access_key",
      import.meta.env.VITE_WEB3FORMS_KEY
    );

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      }).then((res) => res.json());

      if (res.success) {
        setResult(res.message || "Mensaje enviado correctamente");
        event.target.reset();
      } else {
        setResult(res.message || "Ocurrió un error");
      }
    } catch {
      setResult("Error de conexión");
    }
  };

  return (
    <section id="contact" className="section-container py-16 font-montserrat sm:py-20">
      <h4 className="mb-2 text-center text-lg text-[#16a34a] dark:text-[#4ade80]">
        Contáctame
      </h4>

      <h2 className="text-center text-4xl font-semibold text-[#14532d] sm:text-5xl dark:text-[#bbf7d0]">
        Ponte en contacto
      </h2>

      <p className="mx-auto mb-10 mt-5 max-w-2xl text-center text-[15px] leading-7 text-[#166534]/80 sm:mb-12 sm:text-base dark:text-[#bbf7d0]/80">
        ¡Me encantaría saber de ti! Si tienes un proyecto, una pregunta o una
        sugerencia, escríbeme con el formulario.
      </p>

      <form onSubmit={onSubmit} className="max-w-2xl mx-auto">
        <input
          type="hidden"
          name="subject"
          value="Nuevo envío de formulario"
        />

        <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <input
            type="text"
            name="name"
            required
            placeholder="Ingresa tu nombre"
            className="min-h-12 w-full min-w-0 rounded-md border border-gray-300 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#16a34a]/50 dark:border-white/30 dark:bg-darkHover/30"
          />

          <input
            type="email"
            name="email"
            required
            placeholder="Ingresa tu correo electrónico"
            className="min-h-12 w-full min-w-0 rounded-md border border-gray-300 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#16a34a]/50 dark:border-white/30 dark:bg-darkHover/30"
          />
        </div>

        <textarea
          rows="6"
          name="message"
          required
          placeholder="Escribe tu mensaje"
          className="mb-6 w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-[#16a34a]/50 dark:border-white/30 dark:bg-darkHover/30"
        />

        <button
          type="submit"
          className="mx-auto flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-black/80 px-8 py-3 text-white duration-500 hover:bg-black sm:w-max dark:border dark:border-white/30 dark:bg-transparent dark:hover:bg-darkHover"
        >
          Enviar ahora
          <img
            src="/assets/icons/right-arrow-white.png"
            alt=""
            className="w-4"
          />
        </button>

        <p className="mt-4 text-center" aria-live="polite">{result}</p>
      </form>
    </section>
  );
}
