export type ProductCategory =
  | "insecticidas"
  | "fungicidas"
  | "larvicidas"
  | "nematicidas"
  | "mejoradores-suelo"
  | "bioestimulantes"
  | "fertilizantes"
  | "coadyuvantes"
  | "biorremediadores"
  | "control-etologico"
  | "rodenticidas"
  | "pecuario";

export type CategoryGroup =
  | "sanidad"
  | "nutricion"
  | "coadyuvantes"
  | "biorremediadores"
  | "etologico"
  | "rodenticidas"
  | "pecuario";

export interface Product {
  slug: string;
  nameNational: string;
  nameInternational?: string;
  category: ProductCategory;
  group: CategoryGroup;
  type: string;
  formulation?: string;
  description: string;
  application?: string;
  actives?: string;
  targets?: string;
  hasSheet?: boolean;
}

export const categoryGroups: {
  slug: CategoryGroup;
  title: string;
  tagline: string;
  description: string;
  categories: ProductCategory[];
}[] = [
  {
    slug: "sanidad",
    title: "Sanidad Vegetal",
    tagline: "Control biológico integral",
    description:
      "Insecticidas, fungicidas, larvicidas y nematicidas microbiológicos para el manejo sustentable de plagas y enfermedades.",
    categories: ["insecticidas", "fungicidas", "larvicidas", "nematicidas"],
  },
  {
    slug: "nutricion",
    title: "Nutrición y Bioestimulantes",
    tagline: "Productividad desde la raíz",
    description:
      "Mejoradores de suelo microbiológicos, bioestimulantes, engordadores, revitalizadores radiculares y fertilizantes.",
    categories: ["mejoradores-suelo", "bioestimulantes", "fertilizantes"],
  },
  {
    slug: "coadyuvantes",
    title: "Coadyuvantes y Correctores",
    tagline: "Máxima eficacia por gota",
    description:
      "Encapsulantes, correctores de dureza y coadyuvantes que potencian el desempeño de cada aplicación.",
    categories: ["coadyuvantes"],
  },
  {
    slug: "biorremediadores",
    title: "Biorremediadores",
    tagline: "Restaurando el equilibrio",
    description:
      "Consorcios microbianos para restaurar suelos y aguas afectados por residuos y contaminantes.",
    categories: ["biorremediadores"],
  },
  {
    slug: "etologico",
    title: "Control Etológico",
    tagline: "Manejo inteligente del comportamiento",
    description:
      "Trampas, adhesivos y feromonas para monitoreo y control masivo de plagas voladoras y rastreras.",
    categories: ["control-etologico"],
  },
  {
    slug: "rodenticidas",
    title: "Rodenticidas",
    tagline: "Manejo responsable de roedores",
    description:
      "Formulaciones diseñadas para el control eficaz y seguro de roedores en campo e instalaciones.",
    categories: ["rodenticidas"],
  },
  {
    slug: "pecuario",
    title: "Pecuario y Acuícola",
    tagline: "Nueva frontera Novigo",
    description:
      "Soluciones microbiológicas incursionando en la sanidad y productividad del sector pecuario y acuícola.",
    categories: ["pecuario"],
  },
];

export const products: Product[] = [
  // Insecticidas
  {
    slug: "metaveria-40-ew",
    nameNational: "Metaveria 40 EW",
    nameInternational: "Dizan 40 EW",
    category: "insecticidas",
    group: "sanidad",
    type: "Insecticida microbiológico",
    formulation: "Emulsión acuosa concentrada",
    description:
      "Consorcio de microorganismos entomopatógenos con acción insecticida de contacto e ingestión, de alta efectividad biológica.",
    application: "Foliar",
    actives:
      "Metarhizium anisopliae, Beauveria bassiana, Lecanicillium lecanii, Paenibacillus popiliae, Bacillus thuringiensis subespecie kurstaki",
    targets:
      "Escama Blanca del cocotero (Parlagena bennetti), Mosca Blanca (Bemisia tabaci), Barrenador de aguacate (Stenoma catenifer), Trips (Frankliniella occidentalis), Picudo negro del banano (Cosmopolites sordidus), Broca del café (Hypothenemus hampei), entre otros.",
    hasSheet: true,
  },
  {
    slug: "biomet",
    nameNational: "Biomet",
    category: "insecticidas",
    group: "sanidad",
    type: "Insecticida microbiológico de suelo",
    description:
      "Bioinsecticida a base de hongos entomopatógenos para el control de plagas de suelo, larvas y estados inmaduros en raíz.",
    application: "Suelo / drench",
    actives: "Metarhizium anisopliae, Beauveria bassiana",
    targets: "Gallina ciega, gusano alambre, picudos y larvas de coleópteros en suelo.",
  },
  {
    slug: "espartano",
    nameNational: "Espartano",
    category: "insecticidas",
    group: "sanidad",
    type: "Insecticida microbiológico foliar",
    description:
      "Consorcio microbiano de amplio espectro para el control foliar de insectos chupadores y masticadores.",
    application: "Foliar",
    actives: "Beauveria bassiana, Isaria fumosorosea",
    targets: "Mosca blanca, áfidos, trips, cochinilla.",
  },
  {
    slug: "novermo",
    nameNational: "Novermo",
    category: "insecticidas",
    group: "sanidad",
    type: "Bioinsecticida especializado",
    description:
      "Formulación microbiológica para el control de plagas de difícil manejo en ornamentales y hortalizas.",
    application: "Foliar",
  },
  {
    slug: "cercopido",
    nameNational: "Cercopido",
    category: "insecticidas",
    group: "sanidad",
    type: "Insecticida microbiológico",
    description:
      "Consorcio microbiano de amplio espectro formulado para el control de chinches salivosas (cercópidos) y plagas asociadas en pastos y caña.",
    application: "Foliar y suelo",
    actives:
      "Bacillus thuringiensis, Beauveria bassiana, Metarhizium anisopliae, Lecanicillium lecanii, Purpureocillium lilacinum",
    targets: "Chinche salivosa (Aeneolamia spp.), mosca pinta, larvas y ninfas en suelo.",
  },
  {
    slug: "segador",
    nameNational: "Segador",
    category: "insecticidas",
    group: "sanidad",
    type: "Insecticida microbiológico",
    description:
      "Consorcio de acción rápida diseñado para el corte poblacional de plagas en cultivos intensivos.",
    application: "Foliar",
  },
  // Fungicidas
  {
    slug: "trihb",
    nameNational: "TrihB",
    nameInternational: "Tonka 35 EW",
    category: "fungicidas",
    group: "sanidad",
    type: "Fungicida microbiológico",
    formulation: "Emulsión acuosa concentrada",
    description:
      "Consorcio de microorganismos con acción fungicida y bactericida, eficaz en el control de hongos del suelo que afectan la raíz y promotor del desarrollo radicular.",
    application: "Suelo y foliar",
    actives: "Trichoderma harzianum, Bacillus subtilis, Streptomyces lydicus",
    targets:
      "Fusarium oxysporum, Cephalosporium sacchari, Pythium aphanidermatum, Rhizoctonia solani, Phytophthora capsici, Colletotrichum gloeosporioides.",
  },
  {
    slug: "royano",
    nameNational: "Royano",
    category: "fungicidas",
    group: "sanidad",
    type: "Fungicida microbiológico foliar",
    description:
      "Formulación biológica preventiva y curativa para el control de royas y cenicillas en cultivos de alto valor.",
    application: "Foliar",
    targets: "Roya (Hemileia vastatrix), Sigatoka, Cenicilla.",
  },
  {
    slug: "sigano",
    nameNational: "Sigano",
    category: "fungicidas",
    group: "sanidad",
    type: "Fungicida microbiológico",
    description:
      "Diseñado para el control integrado de Sigatoka negra y otras enfermedades foliares del banano y musáceas.",
    application: "Foliar",
    targets: "Sigatoka negra (Mycosphaerella fijiensis), Sigatoka amarilla.",
  },
  {
    slug: "troyano",
    nameNational: "Troyano",
    category: "fungicidas",
    group: "sanidad",
    type: "Fungicida microbiológico",
    description:
      "Fungicida biológico de acción preventiva y antagónica frente a hongos fitopatógenos de suelo y follaje.",
    application: "Suelo y foliar",
    actives: "Trichoderma harzianum, Bacillus subtilis, Lecanicillium lecanii",
    targets: "Fusarium, Rhizoctonia, Sclerotinia, Botrytis, Phytophthora.",
  },
  // Larvicidas
  {
    slug: "biobtbp",
    nameNational: "BioBTBP",
    category: "larvicidas",
    group: "sanidad",
    type: "Larvicida microbiológico",
    description:
      "Bioinsecticida basado en Bacillus thuringiensis para el control selectivo de larvas de lepidópteros.",
    application: "Foliar",
    actives: "Bacillus thuringiensis subespecie kurstaki",
    targets: "Tortuguilla, gusano cogollero, medidor, palomilla dorso de diamante.",
  },
  // Nematicidas
  {
    slug: "lilasol",
    nameNational: "Lilasol",
    nameInternational: "Tristan 55 EW",
    category: "nematicidas",
    group: "sanidad",
    type: "Nematicida microbiológico",
    description:
      "Consorcio microbiano nematófago para el manejo de nematodos fitoparásitos en el suelo.",
    application: "Suelo / drench",
    targets: "Meloidogyne spp., Radopholus similis, Pratylenchus, Helicotylenchus.",
  },
  // Mejoradores de suelo
  {
    slug: "bonasol",
    nameNational: "Bonasol",
    category: "mejoradores-suelo",
    group: "nutricion",
    type: "Mejorador microbiológico de suelo",
    description:
      "Consorcio de microorganismos solubilizadores y descomponedores que restauran la vida del suelo.",
    application: "Suelo",
  },
  {
    slug: "bonanitro",
    nameNational: "Bonanitro",
    category: "mejoradores-suelo",
    group: "nutricion",
    type: "Fijador biológico de nitrógeno",
    description:
      "Bacterias fijadoras de nitrógeno de vida libre que enriquecen el sistema radicular con N atmosférico.",
    application: "Suelo",
  },
  {
    slug: "rhyzol",
    nameNational: "Rhyzol",
    category: "mejoradores-suelo",
    group: "nutricion",
    type: "Inoculante rizosférico",
    description:
      "Consorcio promotor del crecimiento radicular para una rizósfera más activa y resiliente.",
    application: "Semilla y suelo",
  },
  {
    slug: "yungo",
    nameNational: "Yungo",
    category: "mejoradores-suelo",
    group: "nutricion",
    type: "Inoculante micorrícico",
    description:
      "Consorcio de micorrizas y bacterias promotoras del crecimiento que amplía la exploración radicular y la absorción de fósforo.",
    application: "Semilla, suelo y drench",
    actives:
      "Pseudomonas fluorescens, Azotobacter vinelandii, Glomus intraradices, Glomus clarum, Gigaspora margarita, Rhizopogon fulvigleba, Rhizobium leguminosarum",
  },
  {
    slug: "galahad",
    nameNational: "GalaHad",
    category: "mejoradores-suelo",
    group: "nutricion",
    type: "Sustancia afín a fertilizantes",
    description:
      "Consorcio de bacterias promotoras del crecimiento que solubilizan nutrientes y activan la biología del suelo.",
    application: "Suelo y fertirriego",
    actives:
      "Azospirillum brasilense, Azotobacter vinelandii, Bacillus subtilis, Pseudomonas fluorescens, Pseudomonas putida, Gluconacetobacter diazotrophicus",
  },
  {
    slug: "galahad-n",
    nameNational: "GalaHad N",
    category: "mejoradores-suelo",
    group: "nutricion",
    type: "Fijador biológico de nitrógeno",
    description:
      "Formulación enfocada en la fijación biológica de nitrógeno atmosférico para reducir la dependencia de fertilizantes nitrogenados.",
    application: "Suelo y fertirriego",
    actives:
      "Azospirillum brasilense, Azotobacter vinelandii, Azotobacter chroococcum, Gluconacetobacter diazotrophicus",
  },
  {
    slug: "iq-forte",
    nameNational: "iQ Forte",
    category: "fertilizantes",
    group: "nutricion",
    type: "Bioestimulante de oligopéptidos",
    description:
      "Sustancia afín a fertilizantes con oligopéptidos, aminoácidos libres y proteína de origen vegetal que activa el metabolismo del cultivo y mitiga el estrés.",
    application: "Foliar, fertirriego y drench",
    actives: "Oligopéptidos 14.5%, aminoácidos libres 14.5%, proteína 16.0%",
  },
  // Bioestimulantes
  {
    slug: "chrisanto",
    nameNational: "Chrisanto",
    category: "bioestimulantes",
    group: "nutricion",
    type: "Bioestimulante integral",
    description:
      "Complejo de fitohormonas, aminoácidos y extractos que potencia crecimiento, floración y cuaje.",
    application: "Foliar y drench",
  },
  {
    slug: "crassus-k",
    nameNational: "Crassus K",
    category: "bioestimulantes",
    group: "nutricion",
    type: "Engordador de frutos",
    description:
      "Fórmula rica en potasio orgánico y bioactivadores para aumentar calibre, peso y sólidos solubles.",
    application: "Foliar",
  },
  {
    slug: "ayante",
    nameNational: "Ayante",
    category: "bioestimulantes",
    group: "nutricion",
    type: "Revitalizador radicular",
    description:
      "Estimula la emisión de raíces nuevas y la recuperación del sistema radicular después de estrés.",
    application: "Drench",
  },
  {
    slug: "grundo-ca",
    nameNational: "Grundo Ca",
    category: "mejoradores-suelo",
    group: "nutricion",
    type: "Mejorador de suelo con calcio",
    description: "Aporta calcio biodisponible y mejora la estructura del suelo.",
    application: "Suelo",
  },
  {
    slug: "grundo-vivo",
    nameNational: "Grundo Vivo",
    category: "mejoradores-suelo",
    group: "nutricion",
    type: "Enmienda microbiológica",
    description: "Regenera la microbiota del suelo activando ciclos de nutrientes.",
    application: "Suelo",
  },
  // Fertilizantes
  {
    slug: "lanzarot",
    nameNational: "Lanzarot",
    category: "fertilizantes",
    group: "nutricion",
    type: "Fertilizante foliar",
    description: "Formulación balanceada de macro y micronutrientes de alta absorción foliar.",
    application: "Foliar",
  },
  {
    slug: "stalo-amin",
    nameNational: "Stalo Amin",
    category: "fertilizantes",
    group: "nutricion",
    type: "Aminoácidos foliares",
    description: "Aminoácidos libres de origen vegetal para acelerar procesos metabólicos.",
    application: "Foliar",
  },
  {
    slug: "stalo-ca-b",
    nameNational: "Stalo Ca+B",
    category: "fertilizantes",
    group: "nutricion",
    type: "Fertilizante Ca + B",
    description: "Calcio y boro complejados para mejorar cuaje y calidad de fruto.",
    application: "Foliar",
  },
  {
    slug: "stalo-mg-fe-zn",
    nameNational: "Stalo Mg+Fe+Zn",
    category: "fertilizantes",
    group: "nutricion",
    type: "Micronutrientes complejados",
    description: "Corrige deficiencias de magnesio, hierro y zinc con máxima disponibilidad.",
    application: "Foliar",
  },
  {
    slug: "stalo-fe",
    nameNational: "Stalo Fe",
    category: "fertilizantes",
    group: "nutricion",
    type: "Hierro quelatado",
    description: "Hierro de alta absorción para prevenir y corregir clorosis férrica.",
    application: "Foliar y drench",
  },
  {
    slug: "viventem",
    nameNational: "Viventem",
    category: "fertilizantes",
    group: "nutricion",
    type: "Bioactivador nutricional",
    description: "Extractos vegetales que potencian la asimilación de nutrientes.",
    application: "Foliar",
  },
  {
    slug: "karbo-total",
    nameNational: "Karbo Total",
    category: "fertilizantes",
    group: "nutricion",
    type: "Fuente de carbono orgánico",
    description: "Carbono asimilable que impulsa la actividad microbiana y la fotosíntesis.",
    application: "Suelo y foliar",
  },
  // Coadyuvantes
  {
    slug: "kapsul",
    nameNational: "Kapsul",
    category: "coadyuvantes",
    group: "coadyuvantes",
    type: "Encapsulante",
    description: "Encapsula el ingrediente activo protegiéndolo de la radiación UV y prolongando su efecto.",
    application: "Mezcla en tanque",
  },
  {
    slug: "novicor",
    nameNational: "Novicor",
    category: "coadyuvantes",
    group: "coadyuvantes",
    type: "Corrector de dureza y pH",
    description: "Ajusta la dureza y pH del agua de aplicación para maximizar la eficacia de la mezcla.",
    application: "Mezcla en tanque",
  },
  {
    slug: "penetri",
    nameNational: "Penetri",
    category: "coadyuvantes",
    group: "coadyuvantes",
    type: "Coadyuvante penetrante",
    description: "Reduce la tensión superficial y mejora la penetración foliar del activo.",
    application: "Mezcla en tanque",
  },
  {
    slug: "emulzio",
    nameNational: "Emulzio",
    category: "coadyuvantes",
    group: "coadyuvantes",
    type: "Coadyuvante emulsionante",
    description: "Estabiliza mezclas complejas y aumenta la cobertura sobre la superficie foliar.",
    application: "Mezcla en tanque",
  },
  // Biorremediadores
  {
    slug: "biobpbs",
    nameNational: "BioBPBS",
    category: "biorremediadores",
    group: "biorremediadores",
    type: "Biorremediador microbiológico",
    description:
      "Consorcio microbiano diseñado para la degradación de residuos y remediación de suelos y aguas contaminadas.",
    application: "Suelo / cuerpos de agua",
  },
  // Control etológico
  {
    slug: "novitrap",
    nameNational: "Novitrap",
    category: "control-etologico",
    group: "etologico",
    type: "Trampa cromática",
    description: "Trampa para monitoreo y captura masiva de plagas voladoras.",
  },
  {
    slug: "noviglue-fly",
    nameNational: "Noviglue Fly",
    category: "control-etologico",
    group: "etologico",
    type: "Adhesivo entomológico",
    description: "Adhesivo de alta persistencia para trampas de moscas y voladores.",
  },
  {
    slug: "noviglue-crw",
    nameNational: "Noviglue CRW",
    category: "control-etologico",
    group: "etologico",
    type: "Adhesivo rastreros",
    description: "Adhesivo para trampas de plagas rastreras en almacenes e instalaciones.",
  },
  // Rodenticidas
  {
    slug: "novirat",
    nameNational: "Novirat",
    category: "rodenticidas",
    group: "rodenticidas",
    type: "Rodenticida en cebo",
    description: "Cebo altamente palatable para el control de roedores en campo e instalaciones.",
  },
  {
    slug: "novirat-c",
    nameNational: "Novirat C",
    category: "rodenticidas",
    group: "rodenticidas",
    type: "Rodenticida concentrado",
    description: "Formulación concentrada para programas intensivos de control de roedores.",
  },
  // Pecuario
  {
    slug: "metavet",
    nameNational: "Metavet",
    category: "pecuario",
    group: "pecuario",
    type: "Solución microbiológica pecuaria",
    description:
      "Consorcio de hongos entomopatógenos para el control biológico de ectoparásitos en el sector pecuario.",
    application: "Aspersión directa",
  },
];

export function productsByGroup(group: CategoryGroup) {
  return products.filter((p) => p.group === group);
}

export function findProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function findGroup(slug: string) {
  return categoryGroups.find((g) => g.slug === slug);
}