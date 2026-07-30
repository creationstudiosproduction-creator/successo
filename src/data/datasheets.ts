export interface CompositionRow {
  name: string;
  /** Porcentaje declarado (m/v o p/v). */
  percent: number;
  /** Unidades formadoras de colonia, cuando aplica. */
  cfu?: string;
}

export interface DoseRow {
  crops: string;
  target?: string;
  dose: string;
  frequency?: string;
}

export interface Datasheet {
  headline: string;
  compositionTitle: string;
  compositionUnit: string;
  composition: CompositionRow[];
  mechanism?: string;
  benefits: string[];
  applicationMethod: string;
  equipment?: string;
  timing?: string;
  preHarvest?: string;
  phytotoxicity?: string;
  compatibility?: string;
  precautions?: string;
  presentations?: string;
  doseColumns: { crops: string; target?: string; dose: string; frequency?: string };
  doses: DoseRow[];
}

const DISCLAIMER_NOTE =
  "La información contenida en esta ficha técnica se proporciona con buenas intenciones, pero no constituye garantía ni compromiso de responsabilidad. Recomendamos siempre consultar a los especialistas de Agroindustrias Successo.";

export const datasheetNote = DISCLAIMER_NOTE;

export const datasheets: Record<string, Datasheet> = {
  sigano: {
    headline:
      "Consorcio de microorganismos benéficos, con acción fungicida de contacto, eficaz en el control de hongos del follaje, flores y frutos.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Bacillus pumilus", percent: 10, cfu: "9.20 × 10¹⁰ UFC/mL" },
      { name: "Bacillus subtilis", percent: 13, cfu: "2.48 × 10¹⁰ UFC/mL" },
      { name: "Bacillus licheniformis", percent: 10, cfu: "1.10 × 10¹⁰ UFC/mL" },
      { name: "Trichoderma harzianum", percent: 20, cfu: "1.20 × 10⁰⁹ UFC/mL" },
    ],
    mechanism:
      "Sigano 53 SC es un fungicida de contacto con múltiples mecanismos de acción sobre patógenos foliares. Trabaja inicialmente por competencia de alimento y espacio en la superficie vegetal; el efecto inmediato se da por exudación y contacto de metabolitos secundarios sobre infecciones en desarrollo o esporulación. A largo plazo actúa por antagonismo e hiperparasitismo sobre los fitopatógenos, con excelente control preventivo y, según dosis y frecuencia, curativo.",
    benefits: [
      "Se incorpora al manejo integrado de enfermedades.",
      "Apto para agricultura orgánica y convencional.",
      "Cero días a cosecha: puede aplicarse el mismo día de cosecha.",
      "Fácil manejo y aplicación.",
      "Especialmente efectivo contra Mancha Púrpura (Alternaria porri) y Cenicilla (Podosphaera pannosa).",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto en su envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, agite hasta obtener una emulsión homogénea y viértala al tanque lleno hasta la mitad; complete con agua limpia y agitación constante.",
    timing: "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante).",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", target: "Enfermedad", dose: "Dosis" },
    doses: [
      {
        crops: "Cebollín",
        target: "Mancha Púrpura (Alternaria porri)",
        dose: "1.00 L/ha en 200 L de agua (0.7 L/Mz en 140 L)",
      },
      {
        crops: "Rosas",
        target: "Cenicilla (Podosphaera pannosa)",
        dose: "1.00 L/ha en 200 L de agua (0.7 L/Mz en 140 L)",
      },
    ],
  },

  biobtbp: {
    headline:
      "Insecticida microbiológico a base de un consorcio de microorganismos entomopatógenos con alta efectividad biológica.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Bacillus thuringiensis var. kurstaki", percent: 7, cfu: "2.05 × 10¹⁰ UFC/mL" },
      { name: "Bacillus thuringiensis var. israelensis", percent: 10, cfu: "6.00 × 10¹⁰ UFC/mL" },
      { name: "Paenibacillus popilliae", percent: 7, cfu: "1.10 × 10⁰⁹ UFC/mL" },
      { name: "Metarhizium anisopliae", percent: 5, cfu: "5.40 × 10⁰⁸ UFC/mL" },
      { name: "Beauveria bassiana", percent: 5, cfu: "2.10 × 10⁰⁸ UFC/mL" },
    ],
    mechanism:
      "BioBTBP 34 SC es un insecticida de contacto con múltiples mecanismos sobre estadios larvarios de lepidópteros, coleópteros y dípteros. Al contacto o ingestión provoca disturbios metabólicos durante el desarrollo; luego se establece la acción entomopatógena sobre larvas y pupas en suelo, sumada a los metabolitos secundarios nocivos para la plaga. Controla estadios inmaduros y adultos simultáneamente, deteniendo el aumento poblacional.",
    benefits: [
      "Se incorpora al Manejo Integrado de Plagas (MIP).",
      "Apto para agricultura orgánica y convencional.",
      "Cero días a cosecha.",
      "Fácil manejo y aplicación.",
      "Especialmente efectivo contra gallina ciega (Phyllophaga obsoleta).",
    ],
    applicationMethod:
      "Con el pH del agua entre 5.5 y 7.5, agite el envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada hasta obtener una emulsión homogénea, viértala al tanque lleno hasta la mitad y complete con agua limpia bajo agitación.",
    equipment:
      "Equipo terrestre o de acción mecánica, riego por goteo (segundo tercio del tiempo de riego), bomba de mochila manual o de motor.",
    timing:
      "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante) y con al menos 60 % de humedad en el suelo.",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa. No compatible con pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas no compatibles.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación. Bañarse con agua y jabón al terminar y lavar el equipo antes y después de cada jornada.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", target: "Plaga", dose: "Dosis" },
    doses: [
      {
        crops: "Arveja china, ejote francés, frijol, haba, maní, soya, lenteja",
        target: "Gallina ciega (Phyllophaga obsoleta)",
        dose: "1.50 L/ha en 200 L de agua (1.0 L/Mz en 140 L)",
      },
    ],
  },

  espartano: {
    headline:
      "Consorcio de microorganismos entomopatógenos con acción insecticida de alta efectividad biológica.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Metarhizium anisopliae", percent: 10, cfu: "5.40 × 10⁰⁸ UFC/mL" },
      { name: "Beauveria bassiana", percent: 10, cfu: "2.10 × 10⁰⁸ UFC/mL" },
      { name: "Saccharopolyspora spinosa", percent: 25, cfu: "1.78 × 10¹⁰ UFC/mL" },
    ],
    mechanism:
      "Espartano 45 EW es un insecticida de contacto e ingestión que regula poblaciones de insectos plaga, principalmente del orden Thysanoptera. Los activos germinan sobre el insecto y producen enzimas que degradan la cutícula; una vez dentro del hospedero el biocontrolador se reproduce y emite metabolitos tóxicos que alteran sus funciones metabólicas hasta causar pérdida de movimiento, necrosis y momificación.",
    benefits: [
      "Se incorpora al manejo integrado de plagas.",
      "Apto para agricultura orgánica y convencional.",
      "Cero días a cosecha, incluso el mismo día de cosecha.",
      "Especialmente efectivo contra trips (Thrips tabaci, Frankliniella occidentalis).",
    ],
    applicationMethod:
      "Con el pH del agua entre 5.5 y 7.5, agite el envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, viértala al tanque lleno hasta la mitad y complete con agua limpia bajo agitación.",
    equipment:
      "Equipo terrestre o mecánico, bomba de mochila manual o de motor con boquillas de cono relleno o hueco tipo Tee Jet, y equipos aéreos: aviones, helicópteros o drones.",
    timing: "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante).",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa. No compatible con pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación; bañarse al terminar y lavar el equipo cada jornada.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", target: "Plaga", dose: "Dosis" },
    doses: [
      {
        crops: "Cebolla, cebollín, tabaco, chile pimiento, chile jalapeño, tomate, papa, berenjena",
        target: "Trips (Thrips tabaci)",
        dose: "1.5 L/ha en 200 L de agua (1.0 L/Mz en 140 L)",
      },
      {
        crops: "Ejote francés, arveja china, frambuesa, fresa, mora, aguacate, melón, sandía",
        target: "Trips (Frankliniella occidentalis)",
        dose: "1.42 – 2.0 L/ha en 200 L de agua (1.0 – 1.5 L/Mz en 140 L)",
      },
    ],
  },

  lilasol: {
    headline:
      "Consorcio de microorganismos benéficos eficaces en el control de nematodos fitoparasíticos, promoviendo el desarrollo radicular de la planta.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Pochonia chlamydosporia", percent: 20, cfu: "9.20 × 10⁰⁸ UFC/mL" },
      { name: "Purpureocillium lilacinum", percent: 15, cfu: "1.10 × 10¹⁰ UFC/mL" },
      { name: "Bacillus amyloliquefaciens", percent: 20, cfu: "5.10 × 10⁰⁸ UFC/mL" },
    ],
    mechanism:
      "Lilasol 55 EW (Tristan 55 EW) es un nematicida de contacto que controla diversos géneros de nematodos en distintos estadios. Al contacto o ingestión provoca disturbios metabólicos, luego se establece la acción antagónica sobre las poblaciones objetivo y actúan los metabolitos secundarios nocivos para la plaga. Controla estadios inmaduros y adultos de forma simultánea, con muy baja probabilidad de generar resistencia.",
    benefits: [
      "Se incorpora al manejo integrado de plagas.",
      "Apto para agricultura orgánica y convencional.",
      "Cero días a cosecha, incluso el mismo día de cosecha.",
      "Fácil manejo y aplicación.",
      "Especialmente efectivo contra nematodo agallador (Meloidogyne incognita, M. javanica).",
    ],
    applicationMethod:
      "Con el pH del agua entre 5.5 y 7.5, agite el envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, viértala al tanque lleno hasta la mitad y complete con agua limpia bajo agitación.",
    equipment:
      "Equipo terrestre o mecánico, riego por goteo (segundo tercio del tiempo de riego), bomba de mochila manual o de motor, de preferencia con boquillas de abanico.",
    timing: "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante).",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa. No compatible con pH menor a 5.5 o mayor a 7.5.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", target: "Plaga", dose: "Dosis" },
    doses: [
      {
        crops: "Ejote francés, arveja china, frijol, haba, maní, soya",
        target: "Nematodo agallador (Meloidogyne incognita)",
        dose: "1.00 L/ha en 200 L de agua (0.7 L/Mz en 140 L)",
      },
      {
        crops: "Zanahoria, apio, perejil, cilantro, hinojo, eneldo, anís",
        target: "Nematodo agallador (Meloidogyne javanica)",
        dose: "1.00 L/ha en 200 L de agua (0.7 L/Mz en 140 L)",
      },
      {
        crops: "Espinaca, acelga, remolacha",
        target: "Nematodo agallador (Meloidogyne incognita)",
        dose: "1.00 L/ha en 200 L de agua (0.7 L/Mz en 140 L)",
      },
    ],
  },

  ayante: {
    headline:
      "Revitalizador radicular a base de ácidos orgánicos y nutrientes minerales que promueve el desarrollo vigoroso de la raíz y mejora la asimilación de nutrientes.",
    compositionTitle: "Contenido mínimo garantizado",
    compositionUnit: "% m/v",
    composition: [
      { name: "Nitrógeno (N)", percent: 3.39 },
      { name: "Fósforo (P₂O₅)", percent: 0.75 },
      { name: "Hierro (Fe)", percent: 0.64 },
      { name: "Azufre (S)", percent: 0.72 },
      { name: "Zinc (Zn)", percent: 0.74 },
    ],
    mechanism:
      "Ayante es un fertilizante líquido NP con elementos menores, especialmente recomendado para promover el enraizamiento después del trasplante y acompañar el desarrollo del cultivo.",
    benefits: [
      "Revitaliza el sistema radicular.",
      "Incrementa la resistencia natural de las plantas.",
      "Mejora la absorción y translocación de nutrientes.",
      "Mejora la calidad de los cultivos.",
      "Incrementa el desarrollo de la planta y la producción.",
      "Aumenta la tolerancia a condiciones de estrés.",
    ],
    applicationMethod:
      "Aplicar vía riego presurizado dirigido (segundo tercio del tiempo de riego), drench o aspersor de mochila, cubriendo la zona de raíz. Mida la dosis, prepare una premezcla en agua y viértala al tanque agitando constantemente.",
    compatibility:
      "Compatible con insecticidas, acaricidas, bactericidas, fungicidas, nematicidas y fertilizantes de uso común. No mezclar con productos de fuerte reacción alcalina ni con altas concentraciones de calcio.",
    doseColumns: { crops: "Cultivos", dose: "Dosis", frequency: "Frecuencia" },
    doses: [
      {
        crops:
          "Tomate, chile dulce, zanahoria, brócoli, arveja china y dulce, lechuga, ejote francés, cebolla, pepino, melón, sandía, espárrago, okra, soya, rábano, remolacha, maní, papa, maíz, frijol",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 4 aplicaciones por ciclo",
      },
      {
        crops:
          "Naranja, rambután, macadamia, mango, papaya, café, aguacate, limón, lima, mangostán, chicozapote, pitahaya, cacao, plátano, guayaba, pimienta negra",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 4 aplicaciones por ciclo",
      },
      {
        crops: "Caña de azúcar, palma africana, banano, plátano, piña, maíz",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Primera aplicación a la siembra y segunda 15 días después",
      },
      {
        crops: "Rosas, clavel, hoja de cuero, girasol, crisantemo, gerbera, gladiola, lisanthus, zinnia",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 4 aplicaciones por ciclo",
      },
    ],
  },

  chrisanto: {
    headline:
      "Complejo hormonal adicionado con un balance de macro y micronutrientes que favorece el amarre de flor e incrementa el tamaño de los frutos.",
    compositionTitle: "Composición química",
    compositionUnit: "% p/v",
    composition: [
      { name: "Nitrógeno (N)", percent: 0.17 },
      { name: "Fósforo (P₂O₅)", percent: 0.75 },
      { name: "Azufre (S)", percent: 0.92 },
      { name: "Magnesio (MgO)", percent: 0.51 },
      { name: "Zinc (Zn)", percent: 1.52 },
      { name: "Molibdeno (Mo)", percent: 2.31 },
    ],
    mechanism:
      "Fertilizante foliar y al suelo enriquecido con nitrógeno, fósforo, azufre, magnesio, zinc, molibdeno, auxinas, giberelinas y ácido salicílico. En forma líquida los nutrientes son rápidamente asimilables por hojas y raíces. Aplicar temprano en la mañana o por la tarde, evitando temperaturas superiores a 35 °C.",
    benefits: [
      "Incrementa el número de brotes florales amarrados.",
      "Evita pérdidas por aborto de frutos en etapas tempranas.",
      "Rompe la dominancia apical.",
      "Incrementa el número celular por fruto y su tamaño potencial.",
      "Uniformiza los tamaños de fruto a cosecha.",
      "Adicionado con auxinas, giberelinas y ácido salicílico.",
    ],
    applicationMethod:
      "Aplicar vía aspersión foliar con cobertura uniforme. Se recomiendan 200 a 400 L/ha (140 a 280 L/Mz) de volumen de aspersión terrestre, o 60 a 100 L/ha (42 a 70 L/Mz) en aplicación aérea.",
    compatibility:
      "Evite mezclar con fungicidas o soluciones fertilizantes que alteren en exceso el pH o la conductividad eléctrica, ni con productos de fuerte reacción alcalina o equipos con residuos de estos.",
    doseColumns: { crops: "Cultivos", dose: "Recomendación" },
    doses: [
      {
        crops: "Hortalizas, granos básicos, frutales, café, banano, palma africana y ornamentales",
        dose: "0.5 L/ha (0.35 L/Mz) a inicio de floración para estimulación y amarre de flor",
      },
      {
        crops: "Hortalizas y granos en llenado de fruto",
        dose: "0.5 – 1 L/ha (0.35 – 0.7 L/Mz) cuando el fruto alcance 20 – 30 % de su tamaño; repetir cada 15 días, 2 a 3 aplicaciones",
      },
      {
        crops: "Ornamentales",
        dose: "0.4 – 0.8 L/ha (0.28 – 0.56 L/Mz) al inicio de formación de botón; repetir cada 15 días, 2 a 3 aplicaciones",
      },
      {
        crops: "Frutales",
        dose: "1 – 1.5 L/ha (0.7 – 1.05 L/Mz) al inicio de floración; repetir cada 15 días, 2 a 3 aplicaciones",
      },
    ],
  },

  "grundo-ca": {
    headline:
      "Mejorador de suelo que forma agregados y genera estructura granular, incrementando la permeabilidad y la conductividad hidráulica y disminuyendo la compactación.",
    compositionTitle: "Composición química",
    compositionUnit: "% p/v",
    composition: [
      { name: "Nitrógeno (N)", percent: 8.73 },
      { name: "Calcio (CaO)", percent: 7.5 },
    ],
    mechanism:
      "Grundo Ca es un fertilizante al suelo y foliar enriquecido con nitrógeno y calcio, recomendado para cultivos que requieran estos elementos: en forma líquida son rápidamente asimilables por hojas y raíces para crecimiento, desarrollo y producción.",
    benefits: [
      "Favorece la floculación de las partículas del suelo.",
      "Mejora la toma activa de calcio en puntas nuevas de raíz y reduce el estrés por salinidad.",
      "Mejora la retención de humedad y la disponibilidad de nutrientes.",
      "Mejora la capacidad de intercambio catiónico.",
      "Evita o corrige la saturación de sales en el bulbo de riego.",
      "Promueve el desarrollo radicular al reducir la resistencia al crecimiento.",
    ],
    applicationMethod:
      "Aplicar vía riego presurizado dirigido, drench o aspersor de mochila cubriendo la zona radicular. Se recomienda aplicar en el primer tercio del riego para asegurar la apertura del bulbo. Prepare una premezcla y viértala al tanque agitando constantemente.",
    compatibility:
      "Compatible con insecticidas, acaricidas, bactericidas, fungicidas, nematicidas y fertilizantes de uso común. No mezclar con productos de fuerte reacción alcalina ni con altas concentraciones de fósforo.",
    doseColumns: { crops: "Cultivos", dose: "Recomendación" },
    doses: [
      {
        crops:
          "Hortalizas, granos básicos, frutales, berries, café, banano, plátano, palma africana, macadamia, aguacate, piña, cardamomo, flores y follajes, caña de azúcar, stevia, sávila, pilones y almácigos",
        dose: "5 – 15 L/ha (3.5 – 10.5 L/Mz) a intervalos de 20 a 45 días",
      },
    ],
  },

  lanzarot: {
    headline:
      "Enraizador que combina fitohormonas, macronutrientes y ácidos orgánicos para promover la emisión y el desarrollo radicular.",
    compositionTitle: "Composición química",
    compositionUnit: "% p/v",
    composition: [
      { name: "Nitrógeno (N)", percent: 0.28 },
      { name: "Fósforo (P₂O₅)", percent: 1.25 },
      { name: "Azufre (S)", percent: 0.62 },
      { name: "Zinc (Zn)", percent: 1.58 },
    ],
    mechanism:
      "Lanzarot es un fertilizante al suelo y foliar enriquecido con nitrógeno, fósforo, azufre, zinc, auxinas, giberelinas y ácido salicílico, rápidamente asimilable por hojas y raíces para crecimiento, desarrollo y producción del cultivo.",
    benefits: [
      "Promueve la generación de nuevas raíces.",
      "Genera mayor tasa de crecimiento en raíces establecidas.",
      "Facilita el establecimiento rápido después del trasplante o siembra.",
      "Mejora el aprovechamiento del agua y de los nutrientes.",
    ],
    applicationMethod:
      "Aplicar vía riego presurizado dirigido (segundo tercio del tiempo de riego), drench o aspersor de mochila cubriendo la zona radicular. Prepare una premezcla en agua y viértala al tanque agitando constantemente.",
    compatibility:
      "Compatible con insecticidas, acaricidas, bactericidas, fungicidas, nematicidas y fertilizantes de uso común. No mezclar con productos de fuerte reacción alcalina.",
    doseColumns: { crops: "Cultivos", dose: "Recomendación" },
    doses: [
      {
        crops:
          "Hortalizas, granos básicos, frutales, berries, café, banano, plátano, palma africana, macadamia, aguacate, piña, cardamomo, flores y follajes, caña de azúcar, stevia, sávila, pilones y almácigos",
        dose: "1 – 4 L/ha (0.7 – 2.8 L/Mz) al inicio del ciclo o después del trasplante y cuando se observe restricción radicular; use la dosis alta si requiere respuesta inmediata",
      },
      {
        crops: "Nota: daño físico en la punta aérea de crecimiento",
        dose: "Aplicación foliar de 1 L/ha (0.7 L/Mz) para promover nuevos brotes",
      },
    ],
  },

  "stalo-ca-b": {
    headline:
      "Fertilizante foliar de alta asimilación que incrementa la floración y el amarre de fruto.",
    compositionTitle: "Contenido mínimo garantizado",
    compositionUnit: "% m/v",
    composition: [
      { name: "Óxido de calcio (CaO)", percent: 14.2 },
      { name: "Boro (B)", percent: 0.32 },
    ],
    mechanism:
      "STALO Ca-B es un fertilizante líquido de calcio y boro, recomendado para estimular y fortalecer la floración, promover el cuaje del fruto y evitar el aborto por deficiencias.",
    benefits: [
      "Correcta formación del fruto.",
      "Previene y corrige deficiencias de calcio y boro.",
      "Rápida asimilación en la planta.",
      "Incrementa la floración y el amarre del fruto.",
      "Es ambientalmente seguro.",
    ],
    applicationMethod:
      "Aplicar vía foliar cubriendo la mayor parte del follaje. Prepare una premezcla con la dosis medida y viértala al tanque agitando constantemente. No aplicar con altas temperaturas ni con viento fuerte.",
    compatibility:
      "Realizar pruebas de compatibilidad con agroquímicos de uso común antes de la mezcla. No mezclar con productos de fuerte reacción alcalina.",
    doseColumns: { crops: "Cultivos", dose: "Dosis", frequency: "Frecuencia" },
    doses: [
      {
        crops:
          "Tomate, chile dulce, zanahoria, brócoli, arveja china y dulce, lechuga, ejote francés, cebolla, pepino, melón, sandía, espárrago, okra, soya, rábano, remolacha, maní, papa, maíz, frijol",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 3 aplicaciones desde floración",
      },
      {
        crops:
          "Naranja, rambután, macadamia, mango, papaya, café, aguacate, limón, lima, mangostán, chicozapote, pitahaya, cacao, plátano, guayaba, pimienta negra",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 3 aplicaciones desde floración",
      },
      {
        crops: "Palma africana, banano, plátano, piña, maíz",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 3 aplicaciones desde floración",
      },
      {
        crops: "Rosas, clavel, hoja de cuero, girasol, crisantemo, gerbera, gladiola, lisanthus, zinnia",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 3 aplicaciones desde floración",
      },
    ],
  },

  trihb: {
    headline:
      "Consorcio de microorganismos con acción fungicida y bactericida, eficaz en el control de hongos del suelo que afectan la raíz y que además promueve el desarrollo radicular. Identidad internacional: Tonka 35 EW.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Trichoderma harzianum", percent: 19, cfu: "1.20 × 10⁰⁹ UFC/mL" },
      { name: "Bacillus subtilis", percent: 5, cfu: "2.48 × 10¹⁰ UFC/mL" },
      { name: "Streptomyces lydicus", percent: 11, cfu: "1.10 × 10¹⁰ UFC/mL" },
    ],
    mechanism:
      "TriHB 35 EW es un fungicida de contacto que se asocia a la rizosfera creando una zona de protección que evita el establecimiento de patógenos. Limita o detiene la colonización al competir por espacio y alimento en la raíz, y controla por contacto con los metabolitos secundarios y esporas de sus ingredientes activos. Esta combinación de mecanismos ofrece control efectivo de hongos de suelo con muy baja probabilidad de resistencia.",
    benefits: [
      "Se incorpora al manejo integrado de enfermedades.",
      "Apto para agricultura orgánica y convencional.",
      "Cero días a cosecha: puede aplicarse el mismo día de cosecha.",
      "Fácil manejo y aplicación.",
      "Efectivo contra Fusarium oxysporum, Cephalosporium sacchari, Pythium aphanidermatum, Rhizoctonia solani, Phytophthora capsici y Colletotrichum gloeosporioides.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto en su envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, agite hasta obtener una emulsión homogénea y viértala al tanque lleno hasta la mitad; complete con agua limpia y agitación constante.",
    equipment:
      "Equipo terrestre o de acción mecánica, riego por goteo (segundo tercio del tiempo de riego), bomba de mochila manual o de motor, de preferencia con boquillas de abanico.",
    timing:
      "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante) con al menos 60 % de humedad en el suelo.",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", target: "Enfermedad", dose: "Dosis" },
    doses: [
      {
        crops: "Ejote francés, arveja china, frijol, haba, maní, soya",
        target: "Marchitamiento (Fusarium oxysporum f. sp. phaseoli)",
        dose: "1.00 L/ha en 200–400 L de agua (0.7 L/Mz en 140–280 L)",
      },
      {
        crops: "Caña de azúcar",
        target: "Caña seca (Cephalosporium sacchari)",
        dose: "1.00 L/ha en 200–400 L de agua (0.7 L/Mz en 140–280 L)",
      },
      {
        crops: "Tomate, chile, papa, berenjena, hierba mora",
        target: "Marchitamiento (Fusarium oxysporum f. sp. lycopersici)",
        dose: "1.00 L/ha en 200–400 L de agua (0.7 L/Mz en 140–280 L)",
      },
      {
        crops: "Tomate, chile, papa, berenjena, hierba mora",
        target: "Pudrición de la raíz (Pythium aphanidermatum)",
        dose: "1.50 L/ha en 200–400 L de agua (1.0 L/Mz en 140–280 L)",
      },
      {
        crops: "Espinaca, acelga, remolacha",
        target: "Pudrición de la raíz (Rhizoctonia solani)",
        dose: "1.00 L/ha en 200–400 L de agua (0.7 L/Mz en 140–280 L)",
      },
      {
        crops: "Chile pimiento",
        target: "Marchitez del chile (Phytophthora capsici)",
        dose: "1.00 L/ha en 200–400 L de agua (0.7 L/Mz en 140–280 L)",
      },
      {
        crops: "Aguacate",
        target: "Antracnosis (Colletotrichum gloeosporioides)",
        dose: "1.00 L/ha en 200–400 L de agua (0.7 L/Mz en 140–280 L)",
      },
    ],
  },

  royano: {
    headline:
      "Consorcio de microorganismos con acción fungicida, eficaz en el control de hongos del follaje, de alta efectividad biológica.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Trichoderma harzianum", percent: 10, cfu: "1.20 × 10⁰⁸ UFC/mL" },
      { name: "Bacillus subtilis", percent: 5, cfu: "2.48 × 10¹⁰ UFC/mL" },
      { name: "Lecanicillium lecanii", percent: 10, cfu: "9.60 × 10⁰⁵ UFC/mL" },
    ],
    mechanism:
      "Royano 25 EW es un fungicida de contacto con múltiples mecanismos de acción sobre patógenos foliares. Inicia con competencia por alimento y espacio en la superficie vegetal; el efecto inmediato proviene de la exudación y contacto de metabolitos secundarios sobre infecciones en desarrollo o esporulación. A largo plazo actúa por antagonismo e hiperparasitismo, con excelente control preventivo y curativo según dosis y frecuencia.",
    benefits: [
      "Se incorpora al manejo integrado de plagas.",
      "Apto para agricultura orgánica y convencional.",
      "Cero días a cosecha: puede aplicarse el mismo día de cosecha.",
      "Fácil manejo y aplicación.",
      "Efectivo contra Mildiu Velloso (Pseudoperonospora cubensis) y Mildiu Polvoriento (Erysiphe cichoracearum).",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto en su envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, agite hasta obtener una emulsión homogénea y viértala al tanque lleno hasta la mitad; complete con agua limpia y agitación constante.",
    equipment:
      "Equipo terrestre o mecánico, bomba de mochila manual o de motor con boquillas de cono relleno o hueco tipo Tee Jet, y equipos aéreos como aviones, helicópteros o drones.",
    timing: "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante).",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", target: "Enfermedad", dose: "Dosis" },
    doses: [
      {
        crops: "Zucchini, güicoy, pepino, chilacayote, sandía, melón",
        target: "Mildiu velloso (Pseudoperonospora cubensis) y mildiu polvoriento (Erysiphe cichoracearum)",
        dose: "1.0 L/ha en 200 L de agua (0.7 L/Mz en 140 L)",
      },
    ],
  },

  troyano: {
    headline:
      "Consorcio de microorganismos con acción fungicida, eficaz en el control de hongos del follaje, de alta efectividad biológica.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Trichoderma harzianum", percent: 10, cfu: "1.20 × 10⁰⁸ UFC/mL" },
      { name: "Bacillus subtilis", percent: 5, cfu: "2.48 × 10¹⁰ UFC/mL" },
      { name: "Lecanicillium lecanii", percent: 10, cfu: "9.60 × 10⁰⁵ UFC/mL" },
    ],
    mechanism:
      "Troyano 25 EW es un fungicida de contacto con múltiples mecanismos de acción sobre patógenos foliares. Inicia con competencia por alimento y espacio en la superficie vegetal; el efecto inmediato proviene de la exudación y contacto de metabolitos secundarios sobre infecciones en desarrollo o esporulación. A largo plazo actúa por antagonismo e hiperparasitismo, con excelente control preventivo y curativo según dosis y frecuencia.",
    benefits: [
      "Se incorpora al manejo integrado de plagas.",
      "Apto para agricultura orgánica y convencional.",
      "Cero días a cosecha: puede aplicarse el mismo día de cosecha.",
      "Fácil manejo y aplicación.",
      "Efectivo contra Mildiu Velloso (Pseudoperonospora cubensis) y Mildiu Polvoriento (Erysiphe cichoracearum).",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto en su envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, agite hasta obtener una emulsión homogénea y viértala al tanque lleno hasta la mitad; complete con agua limpia y agitación constante.",
    equipment:
      "Equipo terrestre o mecánico, bomba de mochila manual o de motor con boquillas de cono relleno o hueco tipo Tee Jet, y equipos aéreos como aviones, helicópteros o drones.",
    timing: "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante).",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", target: "Enfermedad", dose: "Dosis" },
    doses: [
      {
        crops: "Zucchini, güicoy, pepino, chilacayote, sandía, melón",
        target: "Mildiu velloso (Pseudoperonospora cubensis) y mildiu polvoriento (Erysiphe cichoracearum)",
        dose: "1.0 L/ha en 200 L de agua (0.7 L/Mz en 140 L)",
      },
    ],
  },

  novermo: {
    headline:
      "Consorcio de microorganismos entomopatógenos con acción insecticida, de alta efectividad biológica.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Bacillus thuringiensis", percent: 7.5, cfu: "2.05 × 10¹⁰ UFC/mL" },
      { name: "Paenibacillus popilliae", percent: 7.5, cfu: "1.20 × 10⁰⁹ UFC/mL" },
      { name: "Lecanicillium lecanii", percent: 20, cfu: "2.80 × 10⁰⁸ UFC/mL" },
      { name: "Metarhizium anisopliae", percent: 10, cfu: "5.40 × 10⁰⁸ UFC/mL" },
    ],
    mechanism:
      "Novermo 45 SC es un insecticida de contacto con múltiples mecanismos para controlar estadios larvarios, principalmente de lepidópteros. Al ser ingerido o contactado por la larva provoca disturbios metabólicos; luego se establece la acción entomopatógena sobre larvas y pupas en el suelo. Sus metabolitos secundarios son nocivos para las plagas objetivo y detienen el aumento poblacional al controlar estadios inmaduros, con muy baja probabilidad de resistencia.",
    benefits: [
      "Se incorpora al manejo integrado de plagas.",
      "Apto para agricultura orgánica y convencional.",
      "Cero días a cosecha: puede aplicarse el mismo día de cosecha.",
      "Fácil manejo y aplicación.",
      "Efectivo contra gusano cogollero (Spodoptera frugiperda).",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto en su envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, agite hasta obtener una emulsión homogénea y viértala al tanque lleno hasta la mitad; complete con agua limpia y agitación constante.",
    equipment:
      "Equipo terrestre o mecánico, bomba de mochila manual o de motor con boquillas de cono relleno o hueco tipo Tee Jet, y equipos aéreos como aviones, helicópteros o drones.",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", target: "Plaga", dose: "Dosis" },
    doses: [
      {
        crops: "Maíz",
        target: "Gusano cogollero (Spodoptera frugiperda)",
        dose: "1.40 L/ha en 200 L de agua (1.0 L/Mz en 140 L)",
      },
    ],
  },

  segador: {
    headline:
      "Insecticida–acaricida microbiológico de contacto e ingestión a base de un consorcio de hongos entomopatógenos, en emulsión acuosa concentrada.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Metarhizium anisopliae", percent: 10, cfu: "1.40 × 10⁰⁵ UFC/mL" },
      { name: "Beauveria bassiana", percent: 10, cfu: "2.10 × 10⁰⁵ UFC/mL" },
      { name: "Lecanicillium lecanii", percent: 10, cfu: "2.80 × 10⁰⁵ UFC/mL" },
      { name: "Paecilomyces fumosoroseus", percent: 26, cfu: "1.10 × 10⁰⁵ UFC/mL" },
    ],
    mechanism:
      "Segador 56 EW actúa por contacto e ingestión y regula poblaciones de distintos órdenes de insectos plaga, incluyendo huevecillos. Los ingredientes activos producen enzimas que degradan la cutícula y permiten la penetración del microorganismo; una vez dentro del hospedero, el biocontrolador se reproduce y emite metabolitos tóxicos que ingresan a la hemolinfa, causando deformaciones, alteraciones metabólicas, pérdida de movimiento y finalmente momificación por necrosis completa.",
    benefits: [
      "Se incorpora al manejo integrado de plagas.",
      "Apto para agricultura orgánica.",
      "Cero días a cosecha.",
      "Fácil manejo y aplicación.",
      "Especialmente efectivo contra ácaros (Tetranychus sp.), araña roja (Tetranychus urticae), mosca blanca (Bemisia tabaci) y pulgones (Aphis gossypii, Myzus spp., Brevicoryne brassicae).",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto en su envase original, prepare una premezcla en un recipiente limpio con 5 litros de agua sin cloro y la dosis recomendada hasta obtener una emulsión homogénea; viértala al tanque lleno hasta la mitad y complete con agua limpia con el agitador en funcionamiento. Aplicación foliar.",
    equipment:
      "Equipo terrestre o mecánico, bomba de mochila manual o de motor con boquillas de cono relleno o hueco tipo Tee Jet, y equipos aéreos como aviones, helicópteros o drones.",
    timing: "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante).",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas no compatibles.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación. Báñese con agua y jabón después de aplicar y lave el equipo al final de cada jornada.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", target: "Plaga", dose: "Dosis" },
    doses: [
      {
        crops: "Banano",
        target: "Ácaros (Tetranychus sp.)",
        dose: "1.5 L/ha en 285–857 L de agua (1.05 L/Mz en 200–600 L)",
      },
      {
        crops: "Aguacate",
        target: "Mosca blanca (Bemisia tabaci)",
        dose: "1.5 L/ha en 285–857 L de agua (1.05 L/Mz en 200–600 L)",
      },
      {
        crops: "Fresa",
        target: "Araña roja (Tetranychus urticae)",
        dose: "1.5 L/ha en 285–857 L de agua (1.05 L/Mz en 200–600 L)",
      },
      {
        crops: "Melón y sandía",
        target:
          "Araña roja (Tetranychus urticae), mosca blanca (Bemisia tabaci) y pulgón (Aphis gossypii)",
        dose: "1.5 L/ha en 285–857 L de agua (1.05 L/Mz en 200–600 L)",
      },
      {
        crops: "Tabaco",
        target: "Mosca blanca (Bemisia tabaci) y pulgón (Myzus spp.)",
        dose: "1.42 L/ha en 285–857 L de agua (1.0 L/Mz en 200–600 L)",
      },
      {
        crops: "Arveja china y ejote francés",
        target: "Mosca blanca (Bemisia tabaci) y pulgón (Aphis gossypii)",
        dose: "1.42 L/ha en 285–857 L de agua (1.0 L/Mz en 200–600 L)",
      },
      {
        crops: "Brócoli y coliflor",
        target: "Pulgón ceniciento de la col (Brevicoryne brassicae)",
        dose: "1.42 L/ha en 285–857 L de agua (1.0 L/Mz en 200–600 L)",
      },
    ],
  },

  "metaveria-40-ew": {
    headline:
      "Consorcio de microorganismos entomopatógenos con acción insecticida de contacto e ingestión, de alta efectividad biológica. Identidad internacional: Dizan 40 EW.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Metarhizium anisopliae", percent: 10, cfu: "5.40 × 10⁰⁸ UFC/mL" },
      { name: "Beauveria bassiana", percent: 10, cfu: "2.10 × 10⁰⁸ UFC/mL" },
      { name: "Lecanicillium lecanii", percent: 10, cfu: "2.80 × 10⁰⁸ UFC/mL" },
      { name: "Paenibacillus popilliae", percent: 5, cfu: "1.10 × 10⁰⁹ UFC/mL" },
      { name: "Bacillus thuringiensis var. kurstaki", percent: 5, cfu: "2.00 × 10¹⁰ UFC/mL" },
    ],
    mechanism:
      "Metaveria 40 EW regula poblaciones de distintos órdenes de insectos plaga manteniéndolas bajas. Los ingredientes activos entran en contacto con el insecto y producen enzimas que degradan la cutícula, permitiendo la penetración del microorganismo. Una vez dentro del hospedero —por heridas, degradación cuticular o ingestión de tejido colonizado— el biocontrolador se reproduce y emite metabolitos tóxicos en la hemolinfa que causan deformaciones, pérdida de movimiento, necrosis y momificación.",
    benefits: [
      "Se incorpora al manejo integrado de plagas.",
      "Apto para agricultura orgánica y convencional.",
      "Cero días a cosecha: puede aplicarse el mismo día de cosecha.",
      "Fácil manejo y aplicación.",
      "Efectivo contra escama blanca del cocotero, mosca blanca, barrenador del aguacate, trips, picudo negro del banano y broca del café.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto en su envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, agite hasta obtener una emulsión homogénea y viértala al tanque lleno hasta la mitad; complete con agua limpia y agitación constante.",
    equipment:
      "Equipo terrestre o mecánico, bomba de mochila manual o de motor con boquillas de cono relleno o hueco tipo Tee Jet, y equipos aéreos como aviones, helicópteros o drones.",
    timing: "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante).",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", target: "Plaga", dose: "Dosis" },
    doses: [
      {
        crops: "Palma africana",
        target: "Escama blanca del cocotero (Parlagena bennetti)",
        dose: "0.5 – 1.0 L/ha en 200–400 L de agua (0.25 – 0.75 L/Mz en 140–280 L)",
      },
      {
        crops: "Tomate, tabaco, ejote francés, arveja china, aguacate, sandía, melón",
        target: "Mosca blanca (Bemisia tabaci)",
        dose: "1.0 – 2.14 L/ha en 200–400 L de agua (0.7 – 1.5 L/Mz en 140–280 L)",
      },
      {
        crops: "Aguacate",
        target: "Barrenador del aguacate (Stenoma catenifer)",
        dose: "1.5 L/ha en 200 L de agua (1.0 L/Mz en 140 L)",
      },
      {
        crops: "Cardamomo, fresa, melón, sandía",
        target: "Trips (Frankliniella occidentalis)",
        dose: "1.0 – 2.14 L/ha en 200–400 L de agua (0.7 – 1.5 L/Mz en 140–280 L)",
      },
      {
        crops: "Banano",
        target: "Picudo negro del banano (Cosmopolites sordidus)",
        dose: "1.5 L/ha en 200 L de agua (1.0 L/Mz en 140 L)",
      },
      {
        crops: "Café",
        target: "Broca del café (Hypothenemus hampei)",
        dose: "1.5 L/ha en 200 L de agua (1.0 L/Mz en 140 L)",
      },
    ],
  },

  "grundo-vivo": {
    headline:
      "Acondicionador fisiológico a base de compuestos conjugados de carbono orgánico que induce la exudación radicular y favorece la colonización de microorganismos rizosféricos.",
    compositionTitle: "Composición química",
    compositionUnit: "% m/v",
    composition: [
      { name: "Nitrógeno (N)", percent: 7.97 },
      { name: "Fósforo (P₂O₅)", percent: 5 },
      { name: "Potasio (K₂O)", percent: 4.6 },
    ],
    mechanism:
      "Grundo Vivo favorece la exudación radicular y la colonización de microorganismos rizosféricos benéficos gracias a su formulación con compuestos conjugados de carbono orgánico. Esta interacción mejora la relación raíz–suelo, optimiza la absorción de nutrientes y contribuye a rehabilitar sistemas radiculares deprimidos, asegurando actividad radicular constante durante todo el ciclo productivo.",
    benefits: [
      "Estimula la exudación radicular y la colonización de microorganismos benéficos.",
      "Actúa como fertilizante líquido NPK desde las primeras etapas del cultivo.",
      "Promueve un enraizamiento rápido y eficiente después del trasplante.",
      "Mejora la interacción raíz–suelo y la asimilación de nutrientes.",
      "Rehabilita sistemas radiculares deprimidos.",
      "Mantiene la funcionalidad de la raíz durante todo el ciclo productivo.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Prepare una premezcla en un recipiente limpio con 5 litros de agua sin cloro y la dosis recomendada; viértala al tanque lleno hasta la mitad, complete con agua limpia y agitación constante y aplique al suelo o zona radicular, solo o en mezcla con fertilizantes.",
    equipment:
      "Bomba de mochila y fertirriego. Evite aplicar durante precipitación fuerte; fuera de esa condición puede aplicarse a cualquier hora del día.",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5.",
    doseColumns: { crops: "Cultivos", dose: "Dosis", frequency: "Frecuencia" },
    doses: [
      {
        crops:
          "Tomate, chile dulce, zanahoria, brócoli, arveja china y dulce, lechuga, ejote francés, cebolla, pepino, melón, sandía, espárrago, okra, soya, rábano, remolacha, maní, papa, maíz, frijol",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 4 aplicaciones por ciclo",
      },
      {
        crops:
          "Naranja, rambután, macadamia, mango, papaya, café, aguacate, limón, lima, mangostán, chicozapote, pitahaya, cacao, plátano, guayaba, pimienta negra",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 4 aplicaciones por ciclo",
      },
      {
        crops: "Caña de azúcar, palma africana, banano, plátano, piña, maíz",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Primera aplicación a la siembra y segunda 15 días después",
      },
      {
        crops: "Rosas, clavel, hoja de cuero, girasol, crisantemo, gerbera, gladiola, lisanthus, zinnia",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 4 aplicaciones por ciclo",
      },
    ],
  },

  viventem: {
    headline:
      "Bioestimulante foliar y al suelo enriquecido con nitrógeno, fósforo, azufre, zinc, auxinas, giberelinas y ácido acetilsalicílico que mejora la asimilación y el aprovechamiento de los nutrientes.",
    compositionTitle: "Contenido garantizado",
    compositionUnit: "% p/v",
    composition: [
      { name: "Azufre (S)", percent: 0.81 },
      { name: "Zinc (Zn)", percent: 2.05 },
    ],
    mechanism:
      "Viventem aporta nutrientes en forma líquida, de rápida asimilación por hojas y raíces, junto con reguladores naturales (auxinas, giberelinas y ácido acetilsalicílico) que apoyan las funciones de crecimiento, desarrollo y producción de la planta.",
    benefits: [
      "Mejora la absorción, translocación y asimilación de nutrientes.",
      "Favorece el desarrollo de la planta y la producción del cultivo.",
      "Es ambientalmente seguro.",
    ],
    applicationMethod:
      "Aplicar vía foliar cubriendo la mayor parte del follaje. No aplicar con temperaturas mayores a 35 °C ni con alta velocidad del viento; prefiera las primeras horas de la mañana o la tarde.",
    compatibility:
      "Realizar pruebas de compatibilidad con agroquímicos de uso común antes de mezclar. No mezclar con productos de fuerte reacción alcalina.",
    doseColumns: { crops: "Cultivos", dose: "Dosis y frecuencia" },
    doses: [
      {
        crops:
          "Aguacate, ajo, alcachofa, alfalfa, algodón, arándano, arroz, avena, banano, berenjena, brócoli, café, calabacita, calabaza, cebolla, chile, cítricos, col, coliflor, durazno, espárrago, frambuesa, fresa, frijol, guayabo, lechuga, maíz, mango, manzano, melón, nogal, ornamentales, papa, papayo, pepino, pera, piña, rábano, sandía, tomate, tomatillo, vid, zanahoria, zarzamora",
        dose: "2 – 3 L/ha al final de la etapa de producción, en intervalos de 15 a 20 días",
      },
    ],
  },

  "stalo-mg-fe-zn": {
    headline:
      "Fertilizante foliar de alta asimilación a base de hierro, magnesio, zinc, oligosacarinas y ácidos polihidroxicarboxílicos que incrementa la división celular.",
    compositionTitle: "Contenido mínimo garantizado",
    compositionUnit: "% m/v",
    composition: [
      { name: "Azufre (S)", percent: 6.05 },
      { name: "Magnesio (MgO)", percent: 4.16 },
      { name: "Hierro (Fe)", percent: 4 },
      { name: "Zinc (Zn)", percent: 0.97 },
    ],
    mechanism:
      "Stalo Mg-Fe-Zn es un fertilizante líquido de elementos secundarios que promueven la división celular y estimulan el crecimiento de las plantas, con rápida asimilación foliar.",
    benefits: [
      "Previene y corrige deficiencias de magnesio, hierro y zinc.",
      "Rápida asimilación en la planta.",
      "Mejora el desarrollo vegetativo.",
      "Es ambientalmente seguro.",
    ],
    applicationMethod:
      "Aplicar vía foliar cubriendo la mayor parte del follaje. Mida la dosis, prepare una premezcla en un recipiente con agua limpia y viértala al tanque agitando constantemente. No aplicar con altas temperaturas ni con alta velocidad del viento.",
    compatibility:
      "Realizar pruebas de compatibilidad con agroquímicos de uso común antes de mezclar. No mezclar con productos de fuerte reacción alcalina.",
    doseColumns: { crops: "Cultivos", dose: "Dosis", frequency: "Frecuencia" },
    doses: [
      {
        crops:
          "Tomate, chile dulce, zanahoria, brócoli, arveja china y dulce, lechuga, ejote francés, cebolla, pepino, melón, sandía, espárrago, okra, soya, rábano, remolacha, maní, papa, maíz, frijol",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 3 aplicaciones por ciclo",
      },
      {
        crops:
          "Naranja, rambután, macadamia, mango, papaya, café, aguacate, limón, lima, mangostán, chicozapote, pitahaya, cacao, guayaba, pimienta negra",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 3 aplicaciones por ciclo",
      },
      {
        crops: "Banano, plátano, piña",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 30 días, máximo 2 aplicaciones por ciclo",
      },
      {
        crops: "Rosas, clavel, hoja de cuero, girasol, crisantemo, gerbera, gladiola, lisanthus, zinnia",
        dose: "1.0 – 2.0 L/ha (0.7 – 1.4 L/Mz)",
        frequency: "Cada 15 días, máximo 3 aplicaciones por ciclo",
      },
    ],
  },

  biomet: {
    headline:
      "Consorcio de microorganismos entomopatógenos con acción insecticida de contacto y alta efectividad biológica, especialmente sobre chinches.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Bacillus thuringiensis", percent: 10, cfu: "1.60 × 10¹⁰ UFC/mL" },
      { name: "Beauveria bassiana", percent: 5, cfu: "8.50 × 10⁰⁸ UFC/mL" },
      { name: "Metarhizium anisopliae", percent: 30, cfu: "5.40 × 10⁰⁸ UFC/mL" },
      { name: "Lecanicillium lecanii", percent: 5, cfu: "9.60 × 10¹⁰ UFC/mL" },
      { name: "Purpureocillium lilacinum", percent: 20, cfu: "9.20 × 10⁰⁸ UFC/mL" },
    ],
    mechanism:
      "Biomet 70 EW es un insecticida de contacto con múltiples mecanismos de acción. Actúa al entrar en contacto o ser ingerido por el insecto, provocando disturbios metabólicos; luego, bajo condiciones favorables, se establece la acción antagónica entomopatógena sobre las poblaciones objetivo. También detiene el aumento poblacional al controlar estadios inmaduros, con muy poca posibilidad de generar resistencia.",
    benefits: [
      "Puede incorporarse al Manejo Integrado de Plagas (MIP).",
      "Apto para la agricultura orgánica y convencional.",
      "Cero días a cosecha.",
      "Es de fácil manejo y aplicación.",
      "Especialmente efectivo para chinche salivosa (Aeneolamia postica), entre otros.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto en su envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada hasta obtener una emulsión homogénea, viértala al tanque lleno hasta la mitad y complete con agua limpia y agitación constante. Aplicación foliar.",
    equipment:
      "Equipo terrestre o de acción mecánica, bomba de mochila manual o de motor, preferentemente con boquillas de cono relleno o cono hueco tipo Tee Jet; también equipos aéreos (avión, helicóptero o dron).",
    timing: "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante).",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar y lave el equipo antes y después de cada jornada.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivo", target: "Plaga", dose: "Dosis" },
    doses: [
      {
        crops: "Caña de azúcar",
        target: "Chinche salivosa (Aeneolamia postica)",
        dose: "1.00 L/ha en 200 L de agua (0.7 L/Mz en 140 L)",
      },
    ],
  },

  cercopido: {
    headline:
      "Consorcio de microorganismos entomopatógenos con acción insecticida de contacto, de alta efectividad biológica sobre chinches.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Bacillus thuringiensis", percent: 10, cfu: "1.06 × 10¹⁰ UFC/mL" },
      { name: "Beauveria bassiana", percent: 5, cfu: "8.50 × 10⁰⁸ UFC/mL" },
      { name: "Metarhizium anisopliae", percent: 30, cfu: "5.40 × 10⁰⁸ UFC/mL" },
      { name: "Lecanicillium lecanii", percent: 5, cfu: "9.60 × 10⁰⁸ UFC/mL" },
      { name: "Purpureocillium lilacinum", percent: 20, cfu: "9.20 × 10⁰⁸ UFC/mL" },
    ],
    mechanism:
      "Cercopido 70 EW es un insecticida de contacto con múltiples mecanismos de acción. Trabaja al entrar en contacto o ser ingerido por el insecto provocando disturbios metabólicos y, bajo condiciones favorables, establece la acción antagónica entomopatógena sobre las poblaciones objetivo. También controla estadios inmaduros, deteniendo el aumento poblacional con baja probabilidad de resistencia.",
    benefits: [
      "Puede incorporarse al Manejo Integrado de Plagas (MIP).",
      "Apto para la agricultura orgánica y convencional.",
      "Cero días a cosecha.",
      "Es de fácil manejo y aplicación.",
      "Especialmente efectivo para chinche salivosa (Aeneolamia postica), entre otros.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto en su envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, viértala al tanque lleno hasta la mitad y complete con agua limpia y agitación constante. Aplicación foliar.",
    equipment:
      "Equipo terrestre o de acción mecánica, bomba de mochila manual o de motor con boquillas de cono relleno o cono hueco tipo Tee Jet; también equipos aéreos (avión, helicóptero o dron).",
    timing: "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante).",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar y lave el equipo antes y después de cada jornada.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivo", target: "Plaga", dose: "Dosis" },
    doses: [
      {
        crops: "Caña de azúcar",
        target: "Chinche salivosa (Aeneolamia postica)",
        dose: "1.00 L/ha en 200 L de agua (0.7 L/Mz en 140 L)",
      },
    ],
  },

  bonanitro: {
    headline:
      "Consorcio de microorganismos fijadores de nitrógeno que promueve el crecimiento vegetal, favorece la biodiversidad del suelo y mejora la capacidad de intercambio catiónico.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Azospirillum brasilense", percent: 5, cfu: "6.00 × 10¹⁰ UFC/mL" },
      { name: "Azotobacter vinelandii", percent: 12.5, cfu: "5.00 × 10¹⁰ UFC/mL" },
      { name: "Azotobacter chroococcum", percent: 12.5, cfu: "5.00 × 10¹⁰ UFC/mL" },
      { name: "Gluconacetobacter diazotrophicus", percent: 12.5, cfu: "5.00 × 10¹⁰ UFC/mL" },
    ],
    mechanism:
      "Bonanitro es eficaz en la fijación biológica de nitrógeno mediante una asociación en el área radicular, promoviendo la disponibilidad de este nutriente para la planta.",
    benefits: [
      "Restablece la fertilidad biológica del suelo.",
      "Promueve una fertilización de alta eficiencia.",
      "Incrementa la biomasa activa en el suelo rizosférico.",
      "Aporta a la reducción de la salinidad del suelo.",
      "Favorece el desarrollo de la planta y la producción del cultivo.",
      "Aumenta el contenido de nitrógeno en hojas, brotes, granos y frutos.",
      "Mejora la disponibilidad y absorción de nitrógeno.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto en su envase original, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, viértala al tanque lleno hasta la mitad y complete con agua limpia y agitación constante. Aplicación al suelo.",
    equipment:
      "Equipo terrestre o de acción mecánica, riego por goteo (aplicar en el segundo tercio del tiempo de riego), bomba de mochila manual o de motor, preferentemente con boquillas de abanico.",
    timing:
      "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante), con al menos 60 % de humedad en el suelo.",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5. No aplicar 72 horas antes o después de bactericidas y fungicidas.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar y lave el equipo antes y después de cada jornada.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", dose: "Dosis" },
    doses: [{ crops: "Todos los cultivos", dose: "1 a 2 L/ha (0.7 a 1.4 L/Mz)" }],
  },

  "galahad-n": {
    headline:
      "Consorcio de microorganismos benéficos fijadores de nitrógeno que promueve el crecimiento vegetal e incrementa la toma y disponibilidad de nitrógeno.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Azospirillum brasilense", percent: 5, cfu: "6.00 × 10¹⁰ UFC/mL" },
      { name: "Azotobacter vinelandii", percent: 12.5, cfu: "5.00 × 10¹⁰ UFC/mL" },
      { name: "Azotobacter chroococcum", percent: 12.5, cfu: "5.00 × 10¹⁰ UFC/mL" },
      { name: "Gluconacetobacter diazotrophicus", percent: 12.5, cfu: "5.00 × 10¹⁰ UFC/mL" },
    ],
    mechanism:
      "Galahad N es eficaz en la fijación biológica de nitrógeno por asociación en el área radicular, promoviendo la disponibilidad de este nutriente para la planta.",
    benefits: [
      "Restablece la fertilidad biológica del suelo.",
      "Promueve una fertilización de alta eficiencia.",
      "Incrementa la biomasa activa en el suelo rizosférico.",
      "Aporta a la reducción de la salinidad del suelo.",
      "Favorece el desarrollo de la planta y la producción del cultivo.",
      "Aumenta el contenido de nitrógeno en hojas, brotes, granos y frutos.",
      "Mejora la disponibilidad y absorción de nitrógeno.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, viértala al tanque lleno hasta la mitad y complete con agua limpia y agitación constante. Aplicación al suelo.",
    equipment:
      "Equipo terrestre o de acción mecánica, riego por goteo (segundo tercio del tiempo de riego), bomba de mochila manual o de motor con boquillas de abanico.",
    timing:
      "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante), con al menos 60 % de humedad en el suelo.",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", dose: "Dosis" },
    doses: [{ crops: "Todos los cultivos", dose: "1 a 2 L/ha (0.7 a 1.4 L/Mz)" }],
  },

  bonasol: {
    headline:
      "Consorcio de microorganismos que promueve la solubilización y disponibilidad de nutrientes y mejora el suelo aumentando la diversidad microbiológica benéfica.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Azospirillum brasilense", percent: 3, cfu: "6.00 × 10¹⁰ UFC/mL" },
      { name: "Azotobacter vinelandii", percent: 2.5, cfu: "5.00 × 10¹⁰ UFC/mL" },
      { name: "Bacillus subtilis", percent: 2.5, cfu: "2.80 × 10¹⁰ UFC/mL" },
      { name: "Pseudomonas fluorescens", percent: 2.5, cfu: "7.10 × 10¹⁰ UFC/mL" },
      { name: "Pseudomonas putida", percent: 2.5, cfu: "8.00 × 10¹⁰ UFC/mL" },
      { name: "Gluconacetobacter diazotrophicus", percent: 2.5, cfu: "5.00 × 10¹⁰ UFC/mL" },
    ],
    mechanism:
      "Bonasol es eficaz en la movilización, solubilización y fijación de nutrientes: mejora la interacción radicular con el suelo a través de bacterias rizosféricas que promueven la disponibilidad y asimilación de N, P y K, generando un ambiente propicio para una absorción eficiente.",
    benefits: [
      "Restablece la fertilidad biológica del suelo.",
      "Incrementa la biomasa activa en el suelo rizosférico.",
      "Favorece el desarrollo de la planta y la producción del cultivo.",
      "Mejora la disponibilidad y absorción de nitrógeno, fósforo y potasio.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, viértala al tanque lleno hasta la mitad y complete con agua limpia y agitación constante. Aplicación al suelo.",
    equipment:
      "Equipo terrestre o de acción mecánica, riego por goteo (segundo tercio del tiempo de riego), bomba de mochila manual o de motor con boquillas de abanico.",
    timing:
      "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante), con al menos 60 % de humedad en el suelo.",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", dose: "Dosis" },
    doses: [{ crops: "Todos los cultivos", dose: "1 a 2 L/ha (0.7 a 1.4 L/Mz)" }],
  },

  galahad: {
    headline:
      "Consorcio de microorganismos de alta efectividad biológica que promueve la solubilización y disponibilidad de nutrientes y aumenta la diversidad microbiológica del suelo.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Azospirillum brasilense", percent: 3, cfu: "6.00 × 10¹⁰ UFC/mL" },
      { name: "Azotobacter vinelandii", percent: 2.5, cfu: "5.00 × 10¹⁰ UFC/mL" },
      { name: "Bacillus subtilis", percent: 2.5, cfu: "2.80 × 10¹⁰ UFC/mL" },
      { name: "Pseudomonas fluorescens", percent: 2.5, cfu: "7.10 × 10¹⁰ UFC/mL" },
      { name: "Pseudomonas putida", percent: 2.5, cfu: "8.00 × 10¹⁰ UFC/mL" },
      { name: "Gluconacetobacter diazotrophicus", percent: 2.5, cfu: "5.00 × 10¹⁰ UFC/mL" },
    ],
    mechanism:
      "Galahad es eficaz en la movilización, solubilización y fijación de nutrientes: mejora la interacción radicular con el suelo mediante bacterias rizosféricas que promueven la disponibilidad y asimilación de N, P y K.",
    benefits: [
      "Restablece la fertilidad biológica del suelo.",
      "Incrementa la biomasa activa en el suelo rizosférico.",
      "Favorece el desarrollo de la planta y la producción del cultivo.",
      "Mejora la disponibilidad y absorción de nitrógeno, fósforo y potasio.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, viértala al tanque lleno hasta la mitad y complete con agua limpia y agitación constante. Aplicación al suelo.",
    equipment:
      "Equipo terrestre o de acción mecánica, riego por goteo (segundo tercio del tiempo de riego), bomba de mochila manual o de motor con boquillas de abanico.",
    timing:
      "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante), con al menos 60 % de humedad en el suelo.",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", dose: "Dosis" },
    doses: [{ crops: "Todos los cultivos", dose: "1 a 2 L/ha (0.7 a 1.4 L/Mz)" }],
  },

  yungo: {
    headline:
      "Consorcio de microorganismos benéficos y micorrizas que amplían la exploración radicular y mejoran la toma activa de nutrientes y agua.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Pseudomonas fluorescens", percent: 5, cfu: "6.00 × 10¹⁰ UFC/mL" },
      { name: "Azotobacter vinelandii", percent: 10, cfu: "5.00 × 10¹⁰ UFC/mL" },
      { name: "Glomus intraradices", percent: 10, cfu: "2.00 × 10⁰⁹ UFC/mL" },
      { name: "Glomus clarum", percent: 10, cfu: "1.00 × 10⁰⁹ UFC/mL" },
      { name: "Gigaspora margarita", percent: 10, cfu: "3.00 × 10⁰⁸ UFC/mL" },
      { name: "Rhizobium leguminosarum", percent: 10, cfu: "8.10 × 10⁰⁹ UFC/mL" },
    ],
    mechanism:
      "Yungo es eficaz en la movilización y solubilización de nutrientes: mejora la interacción radicular con el suelo mediante hongos endo y ectomicorrizogénicos capaces de incrementar el tejido radicular, ampliando la zona de exploración del suelo.",
    benefits: [
      "Incrementa el área de exploración radicular y la toma de nutrientes.",
      "Restablece la fertilidad biológica del suelo.",
      "Incrementa la tasa de crecimiento del sistema radicular y su actividad fisiológica.",
      "Favorece la disponibilidad de nutrientes.",
      "Apto para agricultura orgánica y exento de tolerancias en cultivos.",
      "Incrementa la calidad de las cosechas.",
      "Es de fácil manejo y aplicación.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, viértala al tanque lleno hasta la mitad y complete con agua limpia y agitación constante. Aplicación al suelo.",
    equipment:
      "Equipo terrestre o de acción mecánica, riego por goteo (segundo tercio del tiempo de riego), bomba de mochila manual o de motor con boquillas de abanico.",
    timing:
      "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante), con al menos 60 % de humedad en el suelo.",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", dose: "Dosis" },
    doses: [{ crops: "Todos los cultivos", dose: "1 a 2 L/ha (0.7 a 1.4 L/Mz)" }],
  },

  rhyzol: {
    headline:
      "Consorcio de microorganismos benéficos y micorrizas que estimulan la exudación radicular, la colonización del suelo y la toma activa de nutrientes y agua.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [
      { name: "Pseudomonas fluorescens", percent: 5, cfu: "6.00 × 10¹⁰ UFC/mL" },
      { name: "Azotobacter vinelandii", percent: 10, cfu: "5.00 × 10¹⁰ UFC/mL" },
      { name: "Glomus intraradices", percent: 10, cfu: "2.00 × 10⁰⁹ UFC/mL" },
      { name: "Glomus clarum", percent: 10, cfu: "1.00 × 10⁰⁹ UFC/mL" },
      { name: "Gigaspora margarita", percent: 10, cfu: "3.00 × 10⁰⁸ UFC/mL" },
      { name: "Rhizobium leguminosarum", percent: 10, cfu: "8.10 × 10⁰⁹ UFC/mL" },
    ],
    mechanism:
      "Rhyzol es eficaz en la movilización y solubilización de nutrientes gracias a hongos endo y ectomicorrizogénicos que incrementan el tejido radicular y amplían la zona de exploración del suelo.",
    benefits: [
      "Incrementa el área de exploración radicular y la toma de nutrientes.",
      "Restablece la fertilidad biológica del suelo.",
      "Incrementa la tasa de crecimiento del sistema radicular y su actividad fisiológica.",
      "Favorece la disponibilidad de nutrientes.",
      "Apto para agricultura orgánica y exento de tolerancias en cultivos.",
      "Incrementa la calidad de las cosechas.",
      "Es de fácil manejo y aplicación.",
    ],
    applicationMethod:
      "Verifique que el pH del agua esté entre 5.5 y 7.5. Agite el producto, prepare una premezcla con 5 litros de agua limpia sin cloro y la dosis recomendada, viértala al tanque lleno hasta la mitad y complete con agua limpia y agitación constante. Aplicación al suelo.",
    equipment:
      "Equipo terrestre o de acción mecánica, riego por goteo (segundo tercio del tiempo de riego), bomba de mochila manual o de motor con boquillas de abanico.",
    timing:
      "Aplicar en horas frescas (5:00 a 9:00 AM y de 4:00 PM en adelante), con al menos 60 % de humedad en el suelo.",
    preHarvest: "Cero días, sin restricción: producto inocuo para humanos y animales.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "No mezclar con fungicidas, fertilizantes o surfactantes sin prueba previa de compatibilidad. No compatible con productos de pH menor a 5.5 o mayor a 7.5.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar.",
    presentations: "250 y 500 mL; 1, 5, 20 y 200 L.",
    doseColumns: { crops: "Cultivos", dose: "Dosis" },
    doses: [{ crops: "Todos los cultivos", dose: "1 a 2 L/ha (0.7 a 1.4 L/Mz)" }],
  },

  penetri: {
    headline:
      "Coadyuvante siliconado no iónico, adherente, dispersante, penetrante y humectante que reduce la tensión superficial de la mezcla y mejora la cobertura y penetración del ingrediente activo.",
    compositionTitle: "Composición",
    compositionUnit: "% p/v",
    composition: [{ name: "Poliéter polimetilsiloxano polímero", percent: 100 }],
    benefits: [
      "Mejora la cobertura de la aspersión aún bajo condiciones climáticas adversas.",
      "Evita la acumulación del ingrediente activo sobre la hoja, dejando una película uniforme.",
      "Humecta y reduce la tensión superficial mejorando la superficie de contacto de las gotas.",
      "Aumenta la penetración del ingrediente activo, mejorando la efectividad.",
      "Por su alta concentración, las dosis de adherente y agua para la mezcla son bajas.",
    ],
    applicationMethod:
      "Revise que el equipo esté limpio y en buen estado, mida el pH del agua según el producto a usar y agite el envase 30 segundos. Llene el tanque, realice el procedimiento de mezcla del producto principal, agregue los demás productos en el orden correcto y finalmente añada la dosis de Penetri 100 SL directamente al agua, agitando durante 1 minuto.",
    equipment:
      "Cualquier equipo terrestre o aéreo con bajo, medio o alto volumen. No tiene acción perjudicial sobre el equipo.",
    preHarvest: "El indicado para el plaguicida con el que se realiza la mezcla.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "Compatible con la mayoría de agroquímicos; evite mezclar con productos muy ácidos o muy alcalinos.",
    precautions:
      "Aplicación por personal capacitado con guantes, overol, lentes y mascarilla. Conserve el producto en su envase original cerrado, almacene bajo llave en área seca y ventilada a temperatura no mayor de 50 °C, realice triple lavado a los envases vacíos y no contamine cuerpos de agua.",
    presentations: "1, 5, 20 y 200 L.",
    doseColumns: { crops: "Tipo de aplicación", dose: "Dosis" },
    doses: [
      { crops: "Foliar", dose: "50 a 100 mL por tonel de 200 L" },
      { crops: "Drench", dose: "75 a 125 mL por tonel de 200 L" },
    ],
  },

  kapsul: {
    headline:
      "Coadyuvante a base de ácidos grasos: emulsificante, adherente y encapsulante que protege los ingredientes activos de agroquímicos y agrobiológicos de los factores que los degradan.",
    compositionTitle: "Composición",
    compositionUnit: "% m/v",
    composition: [{ name: "Aceite de soya", percent: 90 }],
    mechanism:
      "Kapsul 90 EC se dispersa instantáneamente en el agua y se caracteriza por una alta capacidad de encapsulamiento de productos químicos y biológicos. Sus componentes garantizan una buena emulsión, evitando el lavado de los productos y protegiendo el ingrediente activo de aguas inadecuadas.",
    benefits: [
      "Reduce la pérdida de los pesticidas biológicos y químicos.",
      "Incrementa la acción lubricante que permite el ingreso de los productos a través de los tejidos.",
      "Es de fácil manejo y aplicación.",
      "Puede utilizarse como encapsulador o como adherente.",
    ],
    applicationMethod:
      "Agregue Kapsul 90 EC, mezcle con los productos a utilizar y agite. Ya establecida la mezcla, realice la aplicación foliar con equipos manuales o mecanizados.",
    equipment: "Equipo terrestre: bombas de mochila manuales y equipos motorizados.",
    timing:
      "Aplicar tomando en cuenta las recomendaciones del producto que se desea encapsular.",
    preHarvest:
      "Sin restricciones por tratarse de un producto inocuo para humanos y animales. Considere el período de carencia del plaguicida a mezclar.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "Incompatible con halógenos, ácidos fuertes, bases fuertes y oxidantes fuertes.",
    precautions:
      "Aplicación por personal adulto con equipo de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar. Lave el equipo antes y después de cada jornada y manténgalo fuera del alcance de niños y animales domésticos.",
    presentations: "1, 5, 20 y 200 L.",
    doseColumns: { crops: "Uso", dose: "Recomendación" },
    doses: [
      {
        crops: "Encapsulante / adherente en mezcla",
        dose: "Según las recomendaciones del producto que se desea encapsular",
      },
    ],
  },

  emulzio: {
    headline:
      "Coadyuvante agrícola adherente, emulsificante, penetrante y humectante que potencia plaguicidas, fertilizantes foliares y defoliantes.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% m/v",
    composition: [{ name: "Alcohol graso etoxilado AEO3 (CAS 68439-50-9)", percent: 70 }],
    mechanism:
      "EmulZio 70 SL mejora las propiedades adherentes, dispersantes, penetrantes y humectantes de los plaguicidas, fertilizantes foliares y defoliantes con los que se aplica.",
    benefits: [
      "Puede incorporarse al Manejo Integrado de Plagas (MIP).",
      "Es de fácil manejo y aplicación.",
      "Especialmente efectivo para lograr un mejor efecto penetrante y dispersante de los productos con los que se utiliza.",
    ],
    applicationMethod:
      "Mida el pH del agua (rango 5.5 – 7.5). Agite bien el envase original, prepare una premezcla en un recipiente limpio con 5 litros de agua sin cloro y la dosis recomendada hasta obtener una emulsión homogénea. Vierta la premezcla en el tanque lleno hasta la mitad, complete con agua limpia y agitación constante y finalmente aplique la dosis de EmulZio 70 SL.",
    equipment:
      "Aplicar siguiendo las indicaciones del equipo recomendado para el producto que se va a potencializar.",
    timing: "En los horarios recomendados para el producto que se va a potencializar.",
    preHarvest: "Cero días.",
    phytotoxicity: "No causa fitotoxicidad en las dosis recomendadas.",
    compatibility:
      "Compatible con la mayoría de plaguicidas, fertilizantes y defoliantes de aspersión utilizados en la agricultura.",
    precautions:
      "Aplicación por personal adulto con ropa de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar y lave el equipo antes y después de cada jornada.",
    presentations: "1, 5, 20 y 200 L.",
    doseColumns: { crops: "Productos", dose: "Dosis" },
    doses: [
      { crops: "Insecticidas", dose: "100 mL por cada 100 L de agua" },
      { crops: "Herbicidas", dose: "100 mL por cada 100 L de agua" },
      { crops: "Emulsiones con aceite", dose: "1 mL por litro de agua" },
    ],
  },

  novicor: {
    headline:
      "Corrector de dureza del agua y pH a base de ácidos carboxílicos: secuestra los iones metálicos del agua de aspersión para que los agroquímicos y agrobiológicos no pierdan efectividad.",
    compositionTitle: "Ingredientes activos",
    compositionUnit: "% p/p",
    composition: [
      { name: "Sal disódica de EDTA", percent: 96 },
      { name: "Ácido cítrico", percent: 4 },
    ],
    mechanism:
      "Novicor 100 SP contiene la sal disódica del ácido etilendiaminotetraacético, con propiedades quelantes: forma con los iones metálicos complejos (quelatos) en anillos heterocíclicos polidentados mucho más estables que la unión a un solo átomo ligante. Así transforma las sales de iones metálicos presentes —inestables, poco solubles y muy reactivas— en un compuesto estable no reactivo, evitando que los agroquímicos reaccionen con las sales disueltas y pierdan efectividad.",
    benefits: [
      "Favorece la estabilidad de agroquímicos y agrobiológicos en mezcla.",
      "Buferiza la mezcla a pH 4.",
      "Apto para agricultura orgánica y convencional.",
      "Exento de tolerancias en cultivos.",
      "Incrementa la efectividad de las aplicaciones de agroquímicos y agrobiológicos.",
      "Es de fácil manejo y aplicación.",
    ],
    applicationMethod:
      "Llene el tanque con el 50 % del volumen de agua, agregue el producto (y los demás productos compatibles) con agitación constante y por último complete el volumen de agua, seguido de un adherente si fuera necesario. La aplicación es foliar con equipos manuales o mecanizados.",
    equipment:
      "Aplicaciones terrestres: bombas de mochila manuales y equipos motorizados.",
    preHarvest:
      "Sin restricción por tratarse de un producto inocuo para humanos y animales. Considere el período de carencia del plaguicida a mezclar.",
    phytotoxicity: "No es fitotóxico cuando se utiliza en las dosis recomendadas.",
    compatibility:
      "Incompatible con halógenos, ácidos fuertes, bases fuertes y oxidantes fuertes.",
    precautions:
      "Aplicación por personal adulto con equipo de protección. No comer, fumar ni beber durante la aplicación; báñese con agua y jabón al terminar. Lave el equipo antes y después de cada jornada y manténgalo fuera del alcance de niños y animales domésticos.",
    presentations: "1 y 5 kg.",
    doseColumns: { crops: "Delta dureza del agua (ppm)", dose: "Dosis (g/L de producto)" },
    doses: [
      { crops: "900", dose: "3.00 g/L" },
      { crops: "800", dose: "2.80 g/L" },
      { crops: "700", dose: "2.54 g/L" },
      { crops: "600", dose: "2.22 g/L" },
      { crops: "500", dose: "1.84 g/L" },
      { crops: "400", dose: "1.40 g/L" },
      { crops: "300", dose: "0.91 g/L" },
      { crops: "200", dose: "0.35 g/L" },
      { crops: "150", dose: "0.05 g/L" },
    ],
  },
};

export function findDatasheet(slug: string): Datasheet | undefined {
  return datasheets[slug];
}
