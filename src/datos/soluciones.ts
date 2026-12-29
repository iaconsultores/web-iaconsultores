/** Artículos de soluciones (/soluciones/<slug>): qué se puede automatizar en un sector clave de una zona concreta.
 *  Aquí está la estructura (sector y zonas a las que se enlaza); el texto está en src/textos/soluciones/<slug>.md.
 *  Son ejemplos de lo que se puede hacer, nunca casos de clientes. */

export interface NotaRelacionada {
  titulo: string;
  antes: string;
  enlace: string;
  textoEnlace: string;
  despues: string;
}

export interface Solucion {
  slug: string;
  /** Sector con el que se agrupa en /soluciones */
  sector: string;
  /** Zonas (slugs de datos/zonas.ts) en cuyas páginas aparece el artículo; la primera es la principal */
  zonas: string[];
  /** Nota al final del artículo con un enlace a otra web de la misma sociedad (Agentia Codex S.L.), cuando viene a cuento.
   *  Va aquí y no en el Markdown porque los textos no llevan enlaces externos. */
  relacionado?: NotaRelacionada;
  relacionados?: NotaRelacionada[];
}

/** Otras webs especializadas de Agentia Codex S.L. */
export const RELEVO_ASESOR_ALICANTE = "https://relevoasesor.es/vender-asesoria/alicante/";
export const RELEVO_ASESOR_MURCIA = "https://relevoasesor.es/vender-asesoria/murcia/";
export const RELEVO_ASESOR_JUBILACION_TRADICIONAL = "https://relevoasesor.es/articulos/vender-asesoria-tradicional-por-jubilacion-sin-digitalizar/";
export const RELEVO_ASESOR_HOME = "https://relevoasesor.es/";
export const CONTALIGENCIA_HOME = "https://contaligencia.com/";
export const CONTALIGENCIA_ASESORIAS = "https://contaligencia.com/asesorias";
export const CONTALIGENCIA_INTEGRACIONES = "https://contaligencia.com/integraciones";
export const AGENTIA_CONTABLE_EXT = "https://agentiacontable.com/externalizar-contabilidad";
export const AGENTIA_CONTABLE_EMPRESAS = "https://agentiacontable.com/empresas";

export const SECTORES = [
  "Industria y fabricación",
  "Agroalimentario",
  "Turismo, hostelería e inmobiliario",
  "Comercio, servicios y logística",
] as const;

export type Sector = (typeof SECTORES)[number];

export const SOLUCIONES: readonly (Solucion & { sector: Sector })[] = [
  /* Industria y fabricación */
  { slug: "ia-fabricas-calzado-elche", sector: "Industria y fabricación", zonas: ["elche", "baix-vinalopo"] },
  { slug: "automatizacion-calzado-elda-petrer", sector: "Industria y fabricación", zonas: ["elda", "petrer", "vinalopo-mitja"] },
  { slug: "calzado-almansa-villena", sector: "Industria y fabricación", zonas: ["almansa", "villena", "alt-vinalopo", "provincia-de-albacete"] },
  { slug: "ia-empresas-juguete-ibi", sector: "Industria y fabricación", zonas: ["ibi", "alcoia-comtat"] },
  { slug: "ia-textil-alcoi", sector: "Industria y fabricación", zonas: ["alcoi", "alcoia-comtat"] },
  {
    slug: "agentes-ia-automatizacion-flujos-empresas-alcoy", sector: "Industria y fabricación", zonas: ["alcoi", "alcoia-comtat", "provincia-de-alicante"],
    relacionados: [
      {
        titulo: "Automatización del Libro Diario conectada al ERP de la empresa",
        antes: "Para el área financiera de fábricas y pymes industriales, en Agentia Codex S.L. desarrollamos ",
        enlace: CONTALIGENCIA_INTEGRACIONES,
        textoEnlace: "Contaligencia: Libro Diario automático e integraciones con Sage, A3, ContaSOL, Cegid, Holded y Odoo",
        despues: ", que aprende las subcuentas propias de cada sociedad en servidores de la Unión Europea.",
      },
    ],
  },
  { slug: "automatizacion-textil-hogar-ontinyent", sector: "Industria y fabricación", zonas: ["ontinyent", "provincia-de-valencia"] },
  { slug: "ia-alfombras-textil-crevillent", sector: "Industria y fabricación", zonas: ["crevillent", "baix-vinalopo"] },
  { slug: "ia-marmol-piedra-novelda-pinoso", sector: "Industria y fabricación", zonas: ["novelda", "vinalopo-mitja"] },
  { slug: "automatizacion-fabricas-mueble-yecla", sector: "Industria y fabricación", zonas: ["yecla", "region-de-murcia"] },
  { slug: "ia-cuchilleria-albacete", sector: "Industria y fabricación", zonas: ["provincia-de-albacete"] },
  { slug: "automatizacion-servicios-industriales-cartagena", sector: "Industria y fabricación", zonas: ["cartagena", "region-de-murcia"] },

  /* Agroalimentario */
  { slug: "ia-cooperativas-agricolas-vega-baja", sector: "Agroalimentario", zonas: ["vega-baja", "almoradi", "orihuela"] },
  { slug: "automatizacion-uva-mesa-vinalopo", sector: "Agroalimentario", zonas: ["aspe", "novelda", "vinalopo-mitja"] },
  { slug: "ia-turron-helado-xixona", sector: "Agroalimentario", zonas: ["xixona", "alacanti"] },
  { slug: "ia-bodegas-vinalopo", sector: "Agroalimentario", zonas: ["villena", "alt-vinalopo", "vinalopo-mitja"] },
  { slug: "ia-agroalimentaria-conservas-murcia", sector: "Agroalimentario", zonas: ["molina-de-segura", "murcia", "region-de-murcia"] },
  { slug: "ia-exportadores-citricos-gandia", sector: "Agroalimentario", zonas: ["gandia", "provincia-de-valencia"] },

  /* Turismo, hostelería e inmobiliario */
  { slug: "ia-hoteles-benidorm", sector: "Turismo, hostelería e inmobiliario", zonas: ["benidorm", "marina-baixa"] },
  { slug: "automatizacion-apartamentos-turisticos-torrevieja", sector: "Turismo, hostelería e inmobiliario", zonas: ["torrevieja", "vega-baja", "santa-pola"] },
  { slug: "ia-inmobiliarias-torrevieja-orihuela-costa", sector: "Turismo, hostelería e inmobiliario", zonas: ["torrevieja", "orihuela", "vega-baja"] },
  { slug: "ia-servicios-residentes-extranjeros-marina-alta", sector: "Turismo, hostelería e inmobiliario", zonas: ["xabia", "denia", "calp", "marina-alta"] },
  { slug: "ia-restaurantes-alicante", sector: "Turismo, hostelería e inmobiliario", zonas: ["alicante", "el-campello", "alacanti"] },
  { slug: "ia-hosteleria-altea-la-vila-joiosa", sector: "Turismo, hostelería e inmobiliario", zonas: ["altea", "la-vila-joiosa", "marina-baixa"] },

  /* Comercio, servicios y logística */
  {
    slug: "ia-asesorias-gestorias-alicante", sector: "Comercio, servicios y logística", zonas: ["alicante", "provincia-de-alicante", "san-vicente-del-raspeig"],
    relacionado: {
      titulo: "¿Te planteas vender o traspasar tu despacho?",
      antes: "Relevo Asesor, otra web de Agentia Codex S.L., explica el ",
      enlace: RELEVO_ASESOR_ALICANTE,
      textoEnlace: "traspaso y la venta de asesorías en Alicante",
      despues: ": el mercado de la provincia comarca a comarca, quién compra y cómo se valora un despacho.",
    },
    relacionados: [
      {
        titulo: "¿Buscas que el Libro Diario se haga solo aprendiendo las subcuentas de cada cliente?",
        antes: "Contaligencia, plataforma desarrollada por Agentia Codex S.L., ofrece ",
        enlace: CONTALIGENCIA_ASESORIAS,
        textoEnlace: "Libro Diario y contabilidad automática con IA para asesorías",
        despues: " en servidores europeos, exportando sin cambiar de programa a A3, ContaSOL, Sage, Cegid, Holded o Anfix.",
      },
    ],
  },
  {
    slug: "ia-despachos-contables-elche-orihuela", sector: "Comercio, servicios y logística", zonas: ["orihuela", "elche", "vega-baja", "provincia-de-alicante"],
    relacionados: [
      {
        titulo: "Plataforma propia de Libro Diario automático multi-ERP",
        antes: "Dentro de Agentia Codex S.L. desarrollamos ",
        enlace: CONTALIGENCIA_HOME,
        textoEnlace: "Contaligencia: Libro Diario y contabilidad automática con IA",
        despues: ", que aprende las subcuentas históricas de cada empresa cliente y exporta asientos cuadrados a A3, ContaSOL, Sage, Cegid, Holded, Anfix, Odoo y Business Central.",
      },
      {
        titulo: "¿Valoras comprar una cartera o vender tu asesoría por jubilación?",
        antes: "En ",
        enlace: RELEVO_ASESOR_HOME,
        textoEnlace: "Relevo Asesor (compraventa y traspaso de asesorías en España)",
        despues: ", también de Agentia Codex S.L., conectamos de forma confidencial a titulares que quieren vender su despacho con compradores cualificados.",
      },
    ],
  },
  {
    slug: "automatizacion-documental-administrativa-pymes-valencia-murcia", sector: "Comercio, servicios y logística", zonas: ["murcia", "region-de-murcia", "provincia-de-valencia", "provincia-de-alicante"],
    relacionados: [
      {
        titulo: "Contabilidad automática conectada a tu ERP actual",
        antes: "Si tu departamento financiero trabaja con Odoo, Business Central, Holded, Sage, ContaSOL, Cegid o A3, ",
        enlace: CONTALIGENCIA_INTEGRACIONES,
        textoEnlace: "Contaligencia automatiza el Libro Diario y las integraciones contables",
        despues: " aprendiendo el plan de subcuentas propio de la sociedad y conciliando bancos en la Unión Europea.",
      },
      {
        titulo: "¿Prefieres delegar la producción contable en un equipo especializado?",
        antes: "Otra línea de Agentia Codex S.L., ",
        enlace: AGENTIA_CONTABLE_EXT,
        textoEnlace: "Agentia Contable (servicio de externalización contable para empresas y despachos)",
        despues: ", ejecuta la contabilidad diaria con equipo humano en España entregando los libros listos en el programa del cliente o de su asesoría.",
      },
    ],
  },
  {
    slug: "agencia-ia-automatizacion-procesos-pymes-murcia", sector: "Comercio, servicios y logística", zonas: ["murcia", "cartagena", "molina-de-segura", "region-de-murcia"],
    relacionados: [
      {
        titulo: "Libro Diario y contabilidad automática con IA para empresas",
        antes: "Dentro de Agentia Codex S.L. desarrollamos también ",
        enlace: CONTALIGENCIA_HOME,
        textoEnlace: "Contaligencia: software de Libro Diario y contabilidad automática con IA",
        despues: ", que aprende las subcuentas históricas de tu sociedad y exporta asientos cuadrados a tu ERP actual.",
      },
      {
        titulo: "Contable externo con equipo humano para sociedades limitadas",
        antes: "Si además de automatizar procesos necesitas externalizar la llevanza contable, ",
        enlace: AGENTIA_CONTABLE_EMPRESAS,
        textoEnlace: "Agentia Contable ofrece equipo contable externo en España para pymes",
        despues: ", integrado con el programa de tu empresa o de tu asesoría fiscal.",
      },
    ],
  },
  {
    slug: "ia-libro-diario-asesorias-murcia-valencia", sector: "Comercio, servicios y logística", zonas: ["murcia", "region-de-murcia", "gandia", "ontinyent", "provincia-de-valencia"],
    relacionados: [
      {
        titulo: "Motor especializado que aprende las subcuentas de cada cliente del despacho",
        antes: "Agentia Codex S.L. ha creado específicamente para despachos españoles ",
        enlace: CONTALIGENCIA_ASESORIAS,
        textoEnlace: "Contaligencia para asesorías: Libro Diario automático en A3, ContaSOL, Sage, Cegid y Holded",
        despues: ", alojado en la Unión Europea y con portal de cliente 24/7 con acceso Google.",
      },
      {
        titulo: "¿Te acercas a la jubilación y valoras vender o traspasar tu asesoría?",
        antes: "En ",
        enlace: RELEVO_ASESOR_MURCIA,
        textoEnlace: "Relevo Asesor (venta y traspaso de asesorías en Murcia, Valencia y Alicante)",
        despues: ", también de Agentia Codex S.L., puedes calcular gratis el valor orientativo de tu despacho o hablar en privado sobre una posible venta directa.",
      },
    ],
  },
  {
    slug: "digitalizacion-suave-asesorias-tradicionales-alicante-albacete", sector: "Comercio, servicios y logística", zonas: ["provincia-de-alicante", "provincia-de-albacete", "almansa", "villena"],
    relacionados: [
      {
        titulo: "¿Tienes una asesoría tradicional y piensas en jubilarte sin digitalizarla antes?",
        antes: "En Relevo Asesor, portal de Agentia Codex S.L., explicamos paso a paso cómo ",
        enlace: RELEVO_ASESOR_JUBILACION_TRADICIONAL,
        textoEnlace: "vender una asesoría tradicional por jubilación aunque no esté digitalizada",
        despues: ", y estudiamos directamente compras confidenciales de despachos tradicionales en Alicante, Albacete, Murcia, Valencia y Madrid.",
      },
      {
        titulo: "Automatizar el Libro Diario respetando el programa clásico del despacho",
        antes: "Y si prefieres liberar carga a tu equipo sin cambiar de programa, ",
        enlace: CONTALIGENCIA_ASESORIAS,
        textoEnlace: "Contaligencia automatiza el Libro Diario aprendiendo el plan de subcuentas de cada cliente",
        despues: " y exporta los asientos listos para A3, ContaSOL, Sage, Cegid o Aplifisa.",
      },
    ],
  },
  { slug: "automatizacion-comercios-san-vicente", sector: "Comercio, servicios y logística", zonas: ["san-vicente-del-raspeig", "alicante", "alacanti"] },
  { slug: "ia-clinicas-sant-joan-alicante", sector: "Comercio, servicios y logística", zonas: ["sant-joan-d-alacant", "alicante", "murcia"] },
  { slug: "automatizacion-logistica-transporte-elche", sector: "Comercio, servicios y logística", zonas: ["elche", "alicante", "provincia-de-alicante"] },
  { slug: "ia-empresas-reformas-construccion-alicante", sector: "Comercio, servicios y logística", zonas: ["alicante", "el-campello", "provincia-de-alicante"] },
  { slug: "automatizacion-talleres-mecanicos-elche", sector: "Comercio, servicios y logística", zonas: ["elche", "crevillent", "santa-pola"] },
  { slug: "ia-distribuidores-alimentacion-alicante", sector: "Comercio, servicios y logística", zonas: ["alicante", "alacanti", "provincia-de-alicante"] },
];

export const solucion = (slug: string) => SOLUCIONES.find((s) => s.slug === slug);
export const rutaSolucion = (slug: string) => `/soluciones/${slug}`;
/** Artículos que se muestran en la página de una zona: los suyos y, si no tiene, los de su zona padre */
export const solucionesDe = (slugZona: string) => SOLUCIONES.filter((s) => s.zonas.includes(slugZona));
