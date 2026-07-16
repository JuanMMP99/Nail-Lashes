// constants.js
const CONFIG = {
  business: {
    name: "The Lash & Nail Loft",
    phone: "9514990142",
    address: "Av. Principal #789, San Felipe del Agua, Oaxaca, Oax.",
    mapIframe: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.761!2d-96.723456!3d17.065432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDAzJzU1LjYiTiA5Nsw0MycxMi40Ilc!5e0!3m2!1ses-419!2smx!4v1710000000000!5m2!1ses-419!2smx",
    schedule: "Lunes a Sábado: 9:00 AM - 8:00 PM",
    socials: {
      facebook: "https://facebook.com/theloft",
      instagram: "https://instagram.com/theloft"
    }
  },

  navbar: {
    brand: "THE LOFT",
    links: [
      { name: "Pestañas", url: "#mirada" },
      { name: "Uñas", url: "#uñas" },
      { name: "Servicios", url: "#servicios" },
      { name: "Preguntas", url: "#faqs" },
      { name: "Contacto", url: "#contacto" }
    ],
    ctaText: "Reservar Ahora"
  },

  hero: {
    title: "MARCA LA DIFERENCIA",
    subtitle: "NADA SUPERA LA CONFIANZA DE UN GLAMOUR TOTALMENTE NATURAL.",
    ctaText1: "AGENDAR CITA",
    ctaText2: "BUSCAR LOFT",
    image: "/img/eye.webp"
  },

  splitBanner: {
    title: "PESTAÑAS",
    subtitle: "EXTENSIONES Y MÁS",
    image: "/img/eye2.jpg"
  },

  splitBannerNails: {
    title: "UÑAS",
    subtitle: "ESCULTURALES & MANICURA",
    image: "/img/nail.jpg" 
  },

  services: {
    title: "NUESTRO MENÚ",
    subtitle: "Tratamientos de precisión con estándares de calidad premium de nivel internacional.",
    items: [
      {
        name: "Lifting de Pestañas",
        category: "PESTAÑAS",
        image: "/img/lifting.jpg", // <--- Agrega la ruta de la imagen aquí
        desc: "Curvatura y elevación precisa desde la raíz para maximizar tus pestañas naturales sin extensiones.",
        price: "$450.00",
        waMessage: "Hola, quiero reservar una cita para *Lifting de Pestañas*."
      },
      {
        name: "Brow Lamination",
        category: "CEJAS",
        image: "/img/brow.jpg", // <--- Imagen individual
        desc: "Rediseño e hidratación semipermanente de cejas para un efecto orgánico, tupido y perfectamente ordenado.",
        price: "$400.00",
        waMessage: "Hola, quiero reservar una cita para *Brow Lamination*."
      },
      {
        name: "Uñas Acrílicas",
        category: "UÑAS",
        image: "/img/acrilicas.jpg", // <--- Imagen individual
        desc: "Set estructural premium esculpido con acabados de alta costura, simetría perfecta y durabilidad extrema.",
        price: "$650.00+",
        waMessage: "Hola, quiero reservar una cita para *Uñas Acrílicas*."
      },
      {
        name: "Aplicación de Ruber",
        category: "UÑAS",
        image: "/img/ruber.jpg", // <--- Imagen individual
        desc: "Capa de nivelación y arquitectura molecular para proteger, engrosar y dar balance estético a tu uña natural.",
        price: "$350.00",
        waMessage: "Hola, quiero agendar una *Aplicación de Ruber*."
      },
      {
        name: "Gel Semipermanente",
        category: "UÑAS",
        image: "/img/gel.jpg", // <--- Imagen individual
        desc: "Esmaltado de alta resistencia con pigmentación pura y brillo espejo impecable hasta por 21 días.",
        price: "$250.00",
        waMessage: "Hola, quiero un set de *Gel Semipermanente*."
      },
      {
        name: "Manicura Rusa",
        category: "UÑAS",
        image: "/img/rusa.jpg", // <--- Imagen individual
        desc: "Limpieza profunda con torno de precisión en zona de cutícula para un acabado limpio, perfecto y duradero.",
        price: "$220.00",
        waMessage: "Hola, me interesa agendar una *Manicura Rusa*."
      },
      {
        name: "Pedicura Premium",
        category: "UÑAS",
        image: "/img/pedicura.jpg", // <--- Imagen individual
        desc: "Tratamiento de renovación podal integral con exfoliación orgánica, remoción de asperezas y esmaltado.",
        price: "$350.00",
        waMessage: "Hola, quiero una cita de *Pedicura Premium*."
      },
      {
        name: "Acripie",
        category: "UÑAS",
        image: "/img/acripie.jpg", // <--- Imagen individual
        desc: "Reconstrucción estética milimétrica sobre las uñas de los pies utilizando polímeros de alta resistencia.",
        price: "$320.00",
        waMessage: "Hola, me interesa el servicio de *Acripie*."
      }
    ]
  },

  faqs: [
    {
      question: "¿Cuál es la diferencia entre el Lifting y las extensiones?",
      answer: "El Lifting trabaja directamente con tu pestaña natural estirándola y tintándola desde la base, ideal para un look orgánico y de bajo mantenimiento. Las extensiones adhieren filamentos sintéticos uno a uno para aportar volumen y longitud extrema."
    },
    {
      question: "¿Cuánto dura el recubrimiento de Ruber?",
      answer: "Tiene una retención óptima de entre 3 y 4 semanas. Se recomienda realizar un service de retiro o retoque en este periodo para cuidar el ápice estructural de la uña natural."
    }
  ]
};