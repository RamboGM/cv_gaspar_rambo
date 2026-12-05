import type { Budget } from "../types/budget";

export const budgets: Record<string, Budget> = {
  "marianela-mensa": {
    title: "Propuesta de Desarrollo Web",
    client: "Marianela Mensa",
    developer: "Gaspar Maximiliano Rambo",
    date: "13/11/2025",
    validity: "15 días",
    summary: {
      projectType: "Desarrollo de plataforma de talleres y cursos online",
      totalValue: "USD 650",
      estimatedTimeline: "2 a 3 meses",
      paymentSchedule: "40% anticipo / 40% preproducción / 20% entrega",
    },
    sections: [
      {
        title: "1. Alcance del Proyecto",
        description:
          "Desarrollo de un sitio web profesional enfocado en ofrecer talleres y cursos online con contenido audiovisual. El proyecto incluye diseño integral de la plataforma, sistema para administrar cursos y módulos, área privada para estudiantes, pasarela de pago integrada y optimización para dispositivos móviles, seguridad básica y rendimiento general.",
      },
      {
        title: "2. Valor y Condiciones de Pago",
        items: [
          "Valor total: USD 650.",
          "Plazo estimado: 2 a 3 meses (incluye posibles demoras por fin de año).",
          "Forma de pago: transferencia bancaria o efectivo.",
          "Condiciones de pago: 40% anticipo / 40% preproducción / 20% entrega final (Se puede abonar en pesos).",
        ],
      },
      {
        title: "3. Qué Incluye el Paquete",
        items: [
          "Configuración inicial del sitio en el hosting elegido.",
          "Ajustes técnicos iniciales: dominio, certificado de seguridad y estructura base.",
          "Diseño de las secciones principales: Inicio, Sobre mí, Servicios, Contacto y Tienda/Cursos.",
          "Implementación del sistema para publicación y venta de cursos online.",
          "Creación de plantilla de curso y lección, con un curso inicial de ejemplo cargado.",
          "Integración con pasarela de pago.",
          "Optimización móvil (responsive).",
          "Configuraciones básicas de seguridad y rendimiento.",
          "Capacitación personalizada para administrar el sitio.",
          "Soporte post lanzamiento por 30 días.",
        ],
      },
      {
        title: "4. No Incluye",
        items: [
          "El costo del hosting del sitio web (a cargo del cliente).",
          "Edición avanzada de videos o creación de contenidos audiovisuales.",
          "Desarrollo de branding o diseño gráfico integral.",
        ],
      },
    ],
  },

  barbara: {
    title: "Tienda online para Bárbara Moda Femenina",
    client: "Bárbara Moda Femenina — Villa Dolores, Córdoba",
    developer: "Gaspar Maximiliano Rambo",
    date: "04/12/2026",
    validity: "10 días corridos",
    intro:
      "Una tienda online propia, desarrollada a medida y conectada a tu sistema de gestión, para que el stock y los precios vivan en un solo lugar, con un panel pensado para administrar el negocio desde el celular. Sin comisión por venta: lo que entra por la tienda es tuyo, descontando únicamente la comisión que cobre la pasarela de pago.",
    summary: {
      projectType: "Tienda online a medida con conexión al sistema de gestión y panel de autogestión",
      estimatedTimeline: "De 2 a 8 semanas, según el alcance elegido",
    },

    sectionsTitle: "Alcance del proyecto",
    sections: [
      {
        title: "1. El objetivo",
        description:
          "Bárbara Moda Femenina está en un camino de expansión: el negocio viene creciendo y suma un segundo local. Ese crecimiento multiplica el trabajo manual —controlar el stock entre locales, responder consultas por privado, tomar pedidos de a uno, coordinar envíos— y es justamente la parte que no escala. El objetivo de este proyecto es sumar un canal de venta digital que funcione solo y descargue esa operación, para que la marca pueda crecer sin que crezca en la misma proporción la gestión diaria.",
        items: [
          "Vender y cobrar las 24 horas sin atención manual: la clienta elige, paga y recibe la confirmación sola.",
          "Un solo stock real: lo que se publica sale de tu sistema de gestión, así no se vende algo que ya no está en ninguno de los dos locales.",
          "Pedidos, clientes y envíos ordenados en un panel, en lugar de repartidos entre conversaciones de Instagram y WhatsApp.",
          "Alcance más allá de Villa Dolores: catálogo abierto a todo el país, con envíos integrados y presencia en buscadores y en los asistentes de IA que hoy recomiendan dónde comprar.",
          "Una base preparada para el segundo local y para los que vengan, sin sumar carga administrativa proporcional.",
        ],
      },
      {
        title: "2. Qué vas a recibir",
        description:
          "Este es el alcance completo del proyecto. Más abajo, en las opciones de contratación, se detalla qué parte llega en cada una.",
        groups: [
          {
            title: "Tu tienda online",
            items: [
              "Diseño a medida con la identidad de Bárbara: logo, paleta y estilo de la marca, pensado primero para celular.",
              "Catálogo navegable por categorías, talles y colores, con buscador y fichas de producto claras.",
              "Páginas esenciales: Inicio, Tienda, Producto, Carrito, Finalizar compra, Contacto, Cambios y Envíos.",
              "Productos cargados y organizados a partir de la información que ya tenés.",
            ],
          },
          {
            title: "Conexión con tu sistema",
            items: [
              "Conexión con Dux: stock, precios y productos se actualizan solos, sin cargar nada dos veces.",
              "Una única fuente de verdad: lo que cambia en tu sistema de gestión se refleja en la tienda.",
            ],
          },
          {
            title: "Cobros y envíos",
            items: [
              "Cobro online con las pasarelas de pago que acordemos, como Mercado Pago.",
              "Cálculo de envíos a todo el país con el operador que elijas.",
              "Mails automáticos de confirmación de cada pedido.",
            ],
          },
          {
            title: "Panel de autogestión",
            items: [
              "Un panel simple y optimizado para gestionar pedidos, productos y clientes, desde el celular o la computadora.",
              "Personalizador propio: cambiás banners, logo, títulos, colores y estilo general del sitio, sin depender de nadie.",
              "Sección de marketing: cupones y promociones, recuperación de carritos abandonados, captura de contactos y newsletter.",
            ],
          },
          {
            title: "Visibilidad en buscadores y en IA",
            items: [
              "SEO completo: estructura, títulos, descripciones, velocidad y datos de producto para aparecer bien en Google.",
              "GEO: el catálogo queda preparado para que asistentes como ChatGPT, Gemini o Perplexity puedan leerlo y recomendarlo.",
              "Analítica configurada con Google Analytics y Meta Pixel, con seguimiento de compras.",
              "Fichas de producto redactadas con criterio de venta y de búsqueda.",
            ],
          },
          {
            title: "Acompañamiento",
            items: [
              "Manual de uso práctico, con todo lo necesario para aprender a usar la plataforma.",
              "Videollamadas pactadas para despejar dudas y mostrar cómo funciona.",
              "Garantía sobre cualquier error de funcionamiento de lo entregado.",
            ],
          },
        ],
      },
      {
        title: "3. Kit de Arranque: lo que necesito de vos",
        tone: "warn",
        description:
          "Los plazos se cuentan a partir de que recibo el Kit completo y el anticipo. Si el material llega más tarde de lo previsto, la fecha de publicación se reacomoda en conjunto para que el proyecto avance sin apuros.",
        items: [
          "Logo en vectores (.ai, .svg o .pdf editable) y, si existe, el manual de marca.",
          "Fotos de producto en buena calidad, idealmente con fondo parejo.",
          "Listado de productos con nombre, precio, talles, colores y stock cargados y ordenados.",
          "Textos: quién sos, qué vende el local, políticas de cambio, devolución y envío, y datos de contacto.",
          "Accesos a tu sistema de gestión, a la cuenta del operador de envíos, al hosting, al dominio y a las redes.",
          "Una persona de tu lado que responda consultas en menos de 24 horas durante el desarrollo.",
        ],
      },
      {
        title: "4. Qué no está incluido",
        items: [
          "Hosting y dominio .com.ar, que se contratan a tu nombre.",
          "Licencias de software de terceros, en caso de que alguna función puntual las requiera. Te aviso antes y decidís vos.",
          "Comisiones de las pasarelas de pago y de los operadores de envío.",
          "Producción fotográfica y de video de los productos.",
          "Diseño de identidad de marca desde cero: se trabaja sobre el logo y los colores actuales.",
          "Gestión de redes sociales, pauta publicitaria y presupuesto de campañas.",
          "Carga manual de productos que no estén previamente cargados en tu sistema de gestión.",
        ],
      },
    ],

    plansTitle: "Planes y precios",
    plansDescription:
      "Tres formas de encarar el mismo proyecto. Cambian el alcance de la primera entrega, el plazo y la forma de pago.",
    plans: [
      {
        tag: "Opción A",
        name: "Etapa 1 — Lanzamiento",
        pitch:
          "La tienda publicada y vendiendo con lo esencial, para después ampliarla por etapas.",
        price: "$850.000",
        priceNote: "Pago único por la Etapa 1",
        recurring: "+ $170.000 / mes",
        recurringNote: "Plan Business, mínimo 3 meses",
        timeline: "3 semanas hábiles desde el Kit de Arranque",
        payment: "50% para reservar agenda / 50% al publicar",
        features: [
          "Tienda publicada y lista para vender, con la identidad de la marca.",
          "Hasta 60 productos cargados y sincronizados con tu sistema de gestión.",
          "Cobro online y cálculo de envíos.",
          "Panel de pedidos, productos y clientes.",
          "SEO base para empezar a aparecer en buscadores.",
          "Manual de uso práctico y 1 videollamada pactada.",
          "30 días de garantía sobre errores de lo entregado.",
        ],
        caveats: [
          "El personalizador de banners, logos y estilos entra en la Etapa 2.",
          "La sección de marketing y la optimización GEO entran en las etapas siguientes.",
          "La carga de productos de esta etapa es de hasta 60.",
          "El Plan Business forma parte de esta opción, con un mínimo de 3 meses.",
        ],
      },
      {
        tag: "Opción B",
        name: "Pack Completo",
        pitch:
          "El proyecto entero bajo un solo contrato y un solo precio, con la tienda operativa desde la segunda semana.",
        price: "$1.490.000",
        priceNote: "Pago único · todo incluido",
        recurring: "Soporte desde $75.000 / mes",
        recurringNote: "Opcional, se contrata al finalizar",
        timeline: "Operativa en 2 semanas · completa en 6 a 8 semanas",
        payment: "40% para reservar agenda / 30% en aprobación / 30% al publicar",
        recommended: true,
        recommendedLabel: "Recomendada",
        features: [
          "Todo el alcance del proyecto, sin límites de catálogo.",
          "Catálogo completo cargado y controlado.",
          "Personalizador del sitio y sección de marketing.",
          "SEO avanzado, GEO para asistentes de IA y analítica configurada.",
          "Fichas de producto redactadas, hasta 150 productos.",
          "Dos rondas de revisión sobre el diseño aprobado.",
          "Manual de uso práctico y 2 videollamadas pactadas.",
          "60 días de garantía sobre errores de lo entregado.",
        ],
      },
      {
        tag: "Opción C",
        name: "Pack Completo + Plan Crecimiento",
        pitch:
          "El Pack Completo con descuento, más seis meses de trabajo mensual sobre la tienda ya publicada.",
        price: "$1.390.000",
        priceNote: "Pago único · $100.000 de descuento",
        recurring: "+ $150.000 / mes × 6",
        recurringNote: "Comprometidos por contrato desde la publicación",
        timeline: "Operativa en 2 semanas · completa en 6 a 8 semanas",
        payment: "40% para reservar agenda / 30% en aprobación / 30% al publicar",
        features: [
          "Todo el alcance del Pack Completo.",
          "8 horas mensuales de desarrollo y mejoras a tu pedido: nuevas secciones, campañas, cambios de diseño, automatizaciones.",
          "Actualizaciones, backups diarios y monitoreo de seguridad del sitio.",
          "Reporte mensual de ventas, tráfico y posicionamiento, con recomendaciones concretas.",
          "Prioridad de respuesta: 24 horas hábiles.",
          "Las horas no usadas se acumulan hasta 2 meses.",
        ],
        caveats: [
          "El compromiso de 6 meses es firme; la baja anticipada se factura al 50% de los meses restantes.",
        ],
      },
    ],

    comparison: {
      title: "Qué incluye cada opción",
      columns: ["", "A · Etapa 1", "B · Pack Completo", "C · Completo + Crecimiento"],
      rows: [
        {
          label: "Desarrollo",
          values: ["$850.000", "$1.490.000", "$1.390.000"],
          emphasis: true,
        },
        {
          label: "Plan mensual",
          values: ["$170.000 (mín. 3 meses)", "Opcional desde $75.000", "$150.000 × 6 meses"],
        },
        {
          label: "Tienda publicada y vendiendo",
          values: ["3 semanas", "2 semanas", "2 semanas"],
        },
        {
          label: "Alcance completo entregado",
          values: ["Por etapas", "6 a 8 semanas", "6 a 8 semanas"],
        },
        { label: "Diseño a medida con la identidad de la marca", values: ["✓", "✓", "✓"] },
        { label: "Sincronización de stock y precios con tu sistema de gestión", values: ["✓", "✓", "✓"] },
        { label: "Pasarelas de pago y cálculo de envíos", values: ["✓", "✓", "✓"] },
        { label: "Panel de pedidos, productos y clientes", values: ["✓", "✓", "✓"] },
        { label: "Productos cargados", values: ["Hasta 60", "Catálogo completo", "Catálogo completo"] },
        { label: "Personalizador de banners, logos y estilos", values: ["—", "✓", "✓"] },
        { label: "Marketing: cupones, carritos y newsletter", values: ["—", "✓", "✓"] },
        { label: "SEO avanzado y GEO para asistentes de IA", values: ["—", "✓", "✓"] },
        { label: "Analítica y seguimiento de compras", values: ["—", "✓", "✓"] },
        {
          label: "Manual de uso y videollamadas",
          values: ["Manual + 1 videollamada", "Manual + 2 videollamadas", "Manual + 2 videollamadas"],
        },
        { label: "Horas mensuales de desarrollo", values: ["5 h", "—", "8 h"] },
        { label: "Reporte mensual de ventas y tráfico", values: ["—", "—", "✓"] },
        { label: "Garantía", values: ["30 días", "60 días", "60 días"] },
      ],
    },

    timeline: {
      title: "Agenda de trabajo",
      description:
        "El proyecto arranca en enero. Según la fecha de publicación que necesites, hay dos ritmos posibles.",
      steps: [
        {
          period: "Hasta el 22/12",
          title: "Kit de Arranque",
          detail:
            "Me pasás logo en vectores, fotos de producto, listado de productos con precios y stock, textos de marca, políticas de cambio y envío, y los accesos a tu sistema de gestión, hosting y dominio.",
          owner: "Bárbara",
        },
        {
          period: "23/12 al 30/12",
          title: "Preparación técnica",
          detail:
            "Dejo listo el entorno, el hosting, el dominio, el certificado de seguridad y la conexión con tu sistema de gestión en modo prueba. Esta etapa no requiere tu participación.",
          owner: "Gaspar",
        },
        {
          period: "02/01 al 16/01",
          title: "Ritmo acelerado",
          detail:
            "Sprint de dos semanas con revisiones día por medio. Requiere el Kit de Arranque completo al 22/12 y respuesta en el día a las consultas.",
          owner: "Ambos",
        },
        {
          period: "07/01 al 06/02",
          title: "Ritmo estándar",
          detail:
            "Mismo alcance, con revisiones semanales. La tienda queda publicada a principios de febrero.",
          owner: "Ambos",
        },
        {
          period: "Febrero",
          title: "Tramo final (Opciones B y C)",
          detail:
            "Personalizador, marketing, SEO/GEO y catálogo completo. Requiere tu visto bueno en dos revisiones.",
          owner: "Gaspar",
        },
      ],
    },

    closingSectionsTitle: "Condiciones y garantía",
    closingSections: [
      {
        title: "5. Condiciones comerciales",
        items: [
          "Los valores están expresados en pesos argentinos y tienen una validez de 10 días corridos desde la fecha de este presupuesto.",
          "Pasados los 10 días, o si el proyecto arranca más de 30 días después de la firma, los importes pendientes se actualizan por la variación del dólar oficial del Banco Nación (tipo vendedor) entre la fecha del presupuesto y la fecha de pago.",
          "El anticipo reserva un lugar en la agenda de enero y no es reintegrable. Las fechas se confirman con el anticipo acreditado.",
          "Medios de pago: transferencia bancaria o efectivo. Se emite factura.",
          "Cada etapa incluye dos rondas de revisión. Las rondas adicionales o los cambios sobre algo ya aprobado se presupuestan aparte, a $18.000 la hora.",
          "Los pedidos que amplíen el alcance acordado se cotizan por separado y por escrito antes de ejecutarse.",
          "Costos de terceros a tu cargo, estimados: hosting entre $12.000 y $25.000 por mes y dominio .com.ar alrededor de $8.500 por año.",
          "Si el proyecto se interrumpe por tu decisión, se factura el trabajo efectivamente realizado hasta ese momento y se te entrega todo lo producido.",
          "Si el proyecto queda frenado más de 30 días por falta de material o de respuesta de tu parte, se cierra la etapa en curso, se factura lo hecho y la reanudación se recotiza.",
        ],
      },
      {
        title: "6. Cómo sigue la Opción A",
        description:
          "La Opción A se contrata por etapas. Son tres conceptos distintos, que se pagan por separado:",
        items: [
          "Etapa 1 — Lanzamiento: la tienda publicada y vendiendo, $850.000 en un único pago.",
          "Plan Business: $170.000 por mes, con un mínimo de 3 meses y después mes a mes, con baja avisando con 30 días. Incluye 5 horas mensuales de ajustes y mejoras, actualizaciones, backups y soporte. Las horas son para el mantenimiento y los pedidos del día a día; no se usan para construir las etapas siguientes.",
          "Etapa 2 — Personalizador, marketing y catálogo completo: $390.000 en un único pago, cuando decidas avanzar.",
          "Etapa 3 — SEO avanzado, GEO y analítica: $315.000 en un único pago, cuando decidas avanzar.",
          "Los precios de las Etapas 2 y 3 quedan congelados en pesos durante 90 días desde la publicación de la Etapa 1.",
          "El 50% de lo abonado en Plan Business durante los primeros 3 meses se acredita a la Etapa 2 si se contrata dentro de ese plazo.",
          "Ejemplo: Etapa 1, 6 meses de Plan Business y las Etapas 2 y 3 suman $2.575.000; con el crédito del 50% sobre los primeros 3 meses del plan, el total es de $2.320.000.",
          "Si en cualquier momento preferís pasar a la Opción B, se descuenta la totalidad de lo abonado en la Etapa 1.",
        ],
      },
      {
        title: "7. Garantía, soporte y propiedad",
        items: [
          "Garantía de 30 días en la Opción A y de 60 días en las Opciones B y C sobre cualquier error de funcionamiento de lo entregado, sin cargo.",
          "La garantía cubre errores, no cambios de alcance ni funciones nuevas.",
          "Al completarse el pago total, el sitio, el diseño, los contenidos y la base de datos son de tu propiedad.",
          "El código a medida se entrega con licencia de uso perpetua para este dominio, con todos los accesos a tu nombre.",
          "Si en el futuro trabajás con otro desarrollador, se entrega el sitio documentado y sin bloqueos.",
        ],
      },
    ],

    cta: {
      title: "Cómo seguimos",
      description: "Mi recomendación es la Opción B.",
      steps: [
        "Me decís qué opción elegís y con qué ritmo de trabajo.",
        "Te mando el acuerdo con el alcance detallado y los datos para el anticipo.",
        "Con el anticipo acreditado te reservo la agenda de enero y te paso el Kit de Arranque como checklist.",
        "Arrancamos.",
      ],
      buttonLabel: "Escribirme por WhatsApp",
      buttonHref:
        "https://wa.me/542804342550?text=Hola%20Gaspar%2C%20vi%20el%20presupuesto%20de%20la%20tienda%20y%20quiero%20avanzar.",
    },
  },
};
