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
};

export function findDatasheet(slug: string): Datasheet | undefined {
  return datasheets[slug];
}
