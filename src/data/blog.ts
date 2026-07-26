import coffeeImg from "@/assets/crop-coffee.webp";
import bananaImg from "@/assets/crop-banano-blog.webp";
import melonImg from "@/assets/crop-melon.webp";
import cannabisImg from "@/assets/crop-cannabis.webp";

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  body: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "evaluacion-metaveria-banano-tortuguilla",
    title: "Evaluación de Metaveria y BioBTBP en banano para el control de tortuguilla",
    category: "Boletín técnico · 2024",
    excerpt:
      "Resultados de campo evaluando el consorcio microbiológico Metaveria 40 EW junto a BioBTBP para el control biológico de tortuguilla en plantaciones bananeras.",
    image: bananaImg,
    body: [
      "El manejo de tortuguilla en banano representa uno de los grandes retos para la calidad del racimo destinado a exportación. En esta evaluación de campo comparamos parcelas tratadas con Metaveria 40 EW y BioBTBP frente a un testigo con manejo convencional.",
      "Los resultados mostraron una reducción sostenida de la población de tortuguilla desde la primera aplicación, con niveles de daño en racimo por debajo del umbral de exportación al cierre del ciclo evaluado.",
      "La combinación de un consorcio de hongos entomopatógenos (Metarhizium anisopliae, Beauveria bassiana, Lecanicillium lecanii) con Bacillus thuringiensis kurstaki demuestra un efecto sinérgico sobre distintos estados biológicos de la plaga, sin afectar la fauna benéfica.",
      "Recomendamos incorporar el programa en rotación con controles etológicos (Novitrap + Noviglue) para mantener presión biológica constante y prolongar la vida útil del manejo integrado.",
    ],
  },
  {
    slug: "melon-programa-biologico-2024",
    title: "Programa biológico Successo para melón de exportación",
    category: "Boletín técnico · Abril 2024",
    excerpt:
      "Protocolo integrado para melón que combina bioinsumos de sanidad, nutrición y biorremediación de suelo con enfoque en residualidad cero.",
    image: melonImg,
    body: [
      "El mercado de exportación demanda melones con residualidad cero y calidad interna consistente. El programa Successo integra Metaveria y Espartano para mosca blanca y trips, TrihB para complejo fungoso de suelo, y Chrisanto para floración y cuaje.",
      "La aplicación de Bonasol al inicio del ciclo y Karbo Total en pre-floración fortalece la microbiota rizosférica y la disponibilidad de nutrientes clave.",
      "El uso complementario de Kapsul y Novicor optimiza cada aplicación, protegiendo el activo biológico y ajustando la mezcla al agua de la finca.",
      "El resultado en fincas piloto ha sido una reducción del uso de químicos convencionales cercana al 60% manteniendo o superando los parámetros de calidad.",
    ],
  },
  {
    slug: "cannabis-bioinsecticidas",
    title: "Bioinsecticidas Successo para cannabis medicinal",
    category: "Nota técnica",
    excerpt:
      "Cannabis medicinal exige tolerancia cero a residuos. Los consorcios microbianos Successo ofrecen manejo eficaz de trips, ácaros y mosca blanca sin comprometer la certificación.",
    image: cannabisImg,
    body: [
      "Cannabis medicinal es uno de los cultivos más regulados del mundo en cuanto a residuos. Las opciones biológicas ya no son un accesorio: son el manejo principal.",
      "Metaveria 40 EW y Espartano ofrecen un espectro amplio contra chupadores y masticadores, mientras que TrihB brinda protección radicular en sustrato.",
      "El acompañamiento con Chrisanto y Crassus K maximiza el desarrollo de flor sin usar reguladores sintéticos.",
      "Nuestro equipo técnico trabaja con licenciatarios de la región para diseñar programas específicos por fase (vegetativa, pre-floración, floración y flush).",
    ],
  },
  {
    slug: "boletin-guatemala-2023",
    title: "Casos de campo Successo · Guatemala 2023",
    category: "Boletín · 2023",
    excerpt:
      "Compilado de resultados obtenidos con Metaveria, TrihB y bioestimulantes en café, banano y hortalizas en distintas regiones de Guatemala.",
    image: coffeeImg,
    body: [
      "Durante 2023 acompañamos a productores en Alta Verapaz, Escuintla y Zacapa evaluando el desempeño de nuestro portafolio en condiciones reales de manejo.",
      "En café, la combinación Metaveria + Royano permitió mantener la incidencia de broca y roya en niveles bajos aun en un año climáticamente adverso.",
      "En hortalizas, el uso de TrihB al trasplante marcó una diferencia clara en establecimiento y uniformidad del cultivo.",
      "Este boletín es un recordatorio de que la biología aplicada, cuando es constante y bien acompañada técnicamente, produce resultados reproducibles.",
    ],
  },
];