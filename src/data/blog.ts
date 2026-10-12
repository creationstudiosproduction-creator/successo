import coffeeImg from "@/assets/crop-coffee.webp";
import bananaImg from "@/assets/crop-banano-blog.webp";
import cannabisImg from "@/assets/crop-cannabis.webp";
import greenbeanPhoto from "@/assets/ejotes-reales.webp.asset.json";
import leafImg from "@/assets/leaf-macro.webp";
import microgreensImg from "@/assets/blog-microgreens.webp";
import nutritionImg from "@/assets/blog-melon-nutricion.webp";
import broccoliImg from "@/assets/blog-brocoli.webp";
import watermelonImg from "@/assets/blog-sandia.webp";
import beanSoilImg from "@/assets/blog-ejote-suelo.webp";
import gardeniaImg from "@/assets/blog-gardenia.webp";
import thripsImg from "@/assets/blog-thrips.webp";
import melonImg from "@/assets/blog-melon-cosecha.webp";
import seedlingsAsset from "@/assets/suelo-plantulas.webp.asset.json";
import fieldAsset from "@/assets/campo-hortalizas.webp.asset.json";

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  crop: string;
  excerpt: string;
  image: string;
  authors?: string;
  body: string[];
  takeaways?: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "guia-bioinsumos",
    title: "Guía completa de bioinsumos para agricultura sustentable",
    category: "Guía técnica · Bioinsumos",
    crop: "Todos los cultivos",
    authors: "Investigación y Desarrollo Successo · Grupo Novigo Natura",
    excerpt:
      "Qué son los bioinsumos, cómo funcionan los microorganismos benéficos, qué aportan a la salud del suelo y en qué se diferencian de los insumos químicos tradicionales.",
    image: seedlingsAsset.url,
    body: [
      "Los bioinsumos son productos de origen biológico —microorganismos benéficos, extractos vegetales y metabolitos naturales— utilizados para proteger, nutrir y regenerar los cultivos. A diferencia de los insumos de síntesis química, actúan a través de procesos vivos: colonizan la raíz, compiten con patógenos, solubilizan nutrientes y estimulan las defensas naturales de la planta.",
      "En la práctica, los bioinsumos agrícolas se agrupan en tres grandes familias. Sanidad vegetal: biofungicidas, bioinsecticidas y bionematicidas basados en hongos y bacterias como Trichoderma harzianum, Bacillus subtilis, Beauveria bassiana, Metarhizium anisopliae y Purpureocillium lilacinum. Nutrición y bioestimulación: bacterias fijadoras de nitrógeno, solubilizadoras de fósforo y movilizadoras de potasio, junto con ácidos húmicos, aminoácidos y algas. Biorremediación: consorcios microbianos que degradan residuos de agroquímicos, hidrocarburos y materia orgánica, y descompactan suelos degradados.",
      "Beneficios para la salud del suelo: un suelo tratado con bioinsumos recupera su biología. La materia orgánica se mineraliza mejor, aumenta la disponibilidad real de nutrientes, mejora la porosidad y la retención de humedad, y la raíz explora más volumen de suelo. Ese suelo vivo amortigua el estrés hídrico y térmico, y sostiene rendimientos más estables campaña tras campaña.",
      "Bioinsumos vs. insumos químicos tradicionales: los productos de síntesis dan un golpe de control rápido, pero su uso repetido genera resistencia en plagas y patógenos, deja residuos en fruto y agua, y empobrece la microbiota del suelo. Los bioinsumos trabajan de forma preventiva y acumulativa: exigen planificación y constancia, pero no generan resistencia, no dejan residuos y mejoran el suelo mientras protegen el cultivo. No se trata de sustituir todo de golpe, sino de construir un manejo integrado donde el biológico es la base y el químico se reserva para momentos críticos.",
      "Cómo empezar con insumos orgánicos y biológicos: 1) diagnostica el suelo y el historial de plagas del lote; 2) define un programa por etapas fenológicas —desde semillero o trasplante, no cuando el problema ya explotó—; 3) respeta dosis, calidad del agua y horarios de aplicación (temprano en la mañana o al atardecer); 4) usa coadyuvantes y fuentes de carbono como melaza para potenciar la colonización; 5) mide: incidencia, severidad, biomasa y rendimiento contra un testigo.",
      "Los boletines técnicos de este blog documentan resultados de campo con bioinsumos en café, melón, sandía, brócoli, ejote francés, banano, microgreens y ornamentales en Guatemala y Centroamérica. Si necesitas un programa a la medida de tu cultivo, nuestro equipo agronómico puede diseñarlo contigo.",
    ],
    takeaways: [
      "Bioinsumos = microorganismos benéficos, extractos y metabolitos naturales aplicados al cultivo",
      "Tres familias: sanidad vegetal, nutrición/bioestimulación y biorremediación",
      "No generan resistencia ni residuos y regeneran la biología del suelo",
      "Funcionan de forma preventiva: programa por etapas, no aplicación de emergencia",
    ],
  },
  {
    slug: "sigano-control-pythium-microgreens",
    title: "Sigano: control de Pythium para raíces sanas y cosechas más productivas",
    category: "Newsletter técnico · 2025",
    crop: "Microgreens",
    authors:
      "Jaime Orlando Barrios de León y Jorge Luis Tomalá · TrueNatural, Homestead, Florida",
    excerpt:
      "Ensayo con seis tratamientos en microgreens de amaranto rojo: Sigano a 48 y 96 onzas/100 galones redujo la incidencia de Pythium de 97–100% a apenas 5–10%.",
    image: microgreensImg,
    body: [
      "El manejo agrícola de Pythium sigue siendo un reto importante. Las prácticas culturales —sustratos estériles, drenaje eficiente y desinfección de herramientas— son esenciales, y aunque los fungicidas se han aplicado ampliamente, ya existen reportes de resistencia en poblaciones de Pythium por dosis subletales.",
      "Las estrategias actuales incorporan alternativas sostenibles como agentes de control biológico (Trichoderma, Bacillus) y un manejo racional del riego. Pythium es un patógeno clave porque causa pérdidas significativas en viveros y cultivos comerciales bajo condiciones de alta humedad.",
      "Metodología: microgreens cultivados en bandejas con suelo inoculado con Pythium como fuente de infección. Se evaluaron seis tratamientos (Sigano 12, 16, 24, 48 y 96 onzas por 100 galones de agua, más un testigo), con tres aplicaciones cada tres días. Se midió incidencia de pudrición radicular, severidad, biomasa, germinación y calidad visual.",
      "Incidencia: los tratamientos de 48 y 96 onzas redujeron drásticamente la incidencia (~5–10%) frente a las dosis bajas y el testigo (97–100%), lo que indica una dosis umbral a partir de la cual Sigano previene la infección inicial.",
      "Severidad y biomasa: la severidad fue casi total (100%) en las dosis débiles y el testigo, mientras que las dosis altas mostraron reducciones de 5–15%. En biomasa, los tratamientos débiles y el testigo quedaron en cero, mientras las dosis altas alcanzaron entre 4 y 8 onzas, demostrando que un control efectivo de Pythium permite crecimiento sano.",
      "Análisis garantizado de Sigano: Trichoderma harzianum 1.20 x 10⁹ UFC/mL, Bacillus subtilis 2.48 x 10¹⁰ UFC/mL, Bacillus pumilus 9.20 x 10¹⁰ UFC/mL y Bacillus licheniformis 1.10 x 10¹¹ UFC/mL.",
      "Conclusión: Sigano es una herramienta prometedora para reducir la dependencia de fungicidas químicos y escalar prácticas sostenibles de manejo de enfermedades en sistemas de producción intensiva.",
    ],
    takeaways: [
      "Incidencia de Pythium de 97–100% a 5–10% con dosis de 48–96 oz/100 gal",
      "Severidad reducida a 5–15% frente a 100% del testigo",
      "Biomasa de 4 a 8 onzas donde el testigo no produjo nada",
    ],
  },
  {
    slug: "espartano-45-ew-trips-ejote-frances",
    title: "Espartano 45 EW para el control de trips en ejote francés",
    category: "Hoja técnica · Abril 2025",
    crop: "Ejote francés",
    authors:
      "Fernando Nix, Jaime Barrios y Heliberto Méndez · Investigación y Desarrollo Successo",
    excerpt:
      "San Miguel Dueñas, Sacatepéquez: 10 aplicaciones foliares y 4 al suelo de Espartano 45 EW llevaron la población de trips a 50% frente al 95% del testigo en la última lectura.",
    image: greenbeanPhoto.url,
    body: [
      "El trips es una de las principales plagas del follaje en ejote francés: adultos y ninfas se alimentan del tejido de hojas y órganos en crecimiento provocando deformaciones, y al alimentarse de órganos florales causan aborto, desecación y caída. El uso excesivo de insecticidas químicos genera resistencia y estrés en la planta, reduciendo el rendimiento.",
      "Materiales y métodos: el ensayo se realizó en una plantación comercial de ejote francés variedad Wyatt en San Miguel Dueñas, Sacatepéquez. Se aplicó Espartano 45 EW (Metarhizium anisopliae, Beauveria bassiana, Saccharopolyspora spinosa) a 3 cc/L vía foliar y al suelo para el control de ninfas: 10 aplicaciones al follaje (2 semanales) y 4 al suelo.",
      "En las aplicaciones 5, 6 y 7 se mezcló melaza para potencializar los microorganismos, y en las aplicaciones 8, 9 y 10 se agregó Penetri (50 cc/200 L), coadyuvante que mejora dispersión, adherencia y penetración sobre la superficie foliar.",
      "Resultados: a partir de la quinta y hasta la séptima aplicación se observó una reducción significativa de trips por planta, con 51.72% en el tratamiento contra 30.45% del testigo en la tendencia de control. En las últimas lecturas el tratado se mantuvo en 40–50% de trips por planta mientras el testigo escaló hasta 95%.",
      "Conclusiones: los microorganismos de Espartano son pieza clave del manejo integrado de plagas, se observó control directo sobre Megalurothrips y la versatilidad de aplicación foliar y al suelo permite adaptarlo a distintos esquemas de manejo.",
    ],
    takeaways: [
      "Testigo con 95% de trips por planta vs. 50% con Espartano en la lectura final",
      "Aplicación versátil: foliar y al suelo para ninfas",
      "Penetri potencia adherencia y penetración de los microorganismos",
    ],
  },
  {
    slug: "programa-biofertilizacion-melon-2025",
    title: "Programa de biofertilización de melón (Cucumis melo)",
    category: "Programa técnico · 2025",
    crop: "Melón",
    authors: "Alex Morales y Jaime Barrios · Investigación y Desarrollo",
    excerpt:
      "Programa completo de biofertilización para melón: fijación de nitrógeno, solubilización de fósforo, movilización de potasio y descompactación de suelo por etapas del cultivo.",
    image: nutritionImg,
    body: [
      "El melón es un cultivo de alta demanda por lo nutritivo de la fruta, pero es muy sensible a las condiciones del suelo. La compactación debilita la absorción de nitrógeno, fósforo y potasio; lograr el equilibrio biológico del suelo con hongos y bacterias minimiza el estrés y se traduce en mayor rendimiento y calidad de producción.",
      "Biofertilizantes: ayudan a la fijación de nitrógeno atmosférico, la movilización de potasio y la solubilización de fósforo, logrando una nutrición más eficiente durante todo el ciclo. La línea de fijación de nitrógeno se aplica en dosis de 1.5 litros por manzana en una única aplicación entre los 7 y 12 días después del trasplante.",
      "Para movilización de potasio y solubilización de fósforo se aplica 1 litro por manzana en tres aplicaciones, iniciando el día 16 después del trasplante y con intervalos de 18 días entre aplicación.",
      "Salud del suelo: el programa incorpora descompactadores y mejoradores de suelo (15 litros por manzana entre los 12 y 18 días después del trasplante, etapa B) para mejorar la nutrición, la biología del suelo y la retención de agua.",
      "Las investigaciones han demostrado que el rendimiento puede aumentar cerca de un 10% y el uso de fertilizante disminuir hasta un 30%, dependiendo del nivel de fertilización y de los análisis previos de suelo.",
    ],
    takeaways: [
      "Hasta 30% menos fertilizante sintético",
      "Incremento de rendimiento cercano al 10%",
      "Programa dividido por etapas desde el trasplante",
    ],
  },
  {
    slug: "hernia-cruciferas-brocoli-patzicia",
    title:
      "Microorganismos benéficos para el control de la hernia de las crucíferas en brócoli",
    category: "Hoja técnica · Marzo 2024",
    crop: "Brócoli",
    authors: "Departamento de Investigación y Desarrollo · Patzicía, Chimaltenango",
    excerpt:
      "Ensayo en Patzicía, Chimaltenango, evaluando un programa biológico Successo aplicado vía drench contra Plasmodiophora brassicae en brócoli de exportación.",
    image: broccoliImg,
    body: [
      "A nivel nacional se tienen sembradas aproximadamente 7,000 manzanas de brócoli, con rendimientos entre 24,000 y 26,000 libras por manzana. Guatemala exporta principalmente a Estados Unidos, El Salvador, Belice, Honduras, México y Japón.",
      "Una de las enfermedades más importantes del cultivo es la hernia de las crucíferas (Plasmodiophora brassicae): las plantas infectadas se atrofian, se malforma el sistema radical y aparece marchitez y clorosis foliar que puede llegar a la muerte de la planta.",
      "El ensayo se realizó en 65 m² equivalentes a dos surcos, iniciando la aplicación desde la siembra en una plantación comercial. El programa establecido por el Departamento de Investigación y Desarrollo de Agroindustrias Successo se aplicó al suelo vía drench en cuatro aplicaciones.",
      "Los microorganismos benéficos favorecen el desarrollo radicular uniforme, la solubilidad y asimilación de nutrientes en el suelo y fortalecen el sistema inmunológico de la planta sin causar estrés, permitiendo cumplir los parámetros de residualidad exigidos por los mercados de exportación.",
    ],
    takeaways: [
      "4 aplicaciones al suelo vía drench desde la siembra",
      "Raíces uniformes y menor incidencia de hernia",
      "Manejo compatible con exportación",
    ],
  },
  {
    slug: "sandia-control-hongos-suelo-chiquimulilla",
    title:
      "Microorganismos benéficos y revitalizador radicular para el control de enfermedades del suelo en sandía",
    category: "Hoja técnica · Septiembre 2024",
    crop: "Sandía",
    authors: "Departamento de Ciencias de Cultivo y Protección Vegetal · Chiquimulilla, Santa Rosa",
    excerpt:
      "Evaluación en 15.5 manzanas de sandía comparando el programa Successo contra un testigo comercial para el control de hongos patógenos del suelo.",
    image: watermelonImg,
    body: [
      "Las exportaciones de sandía han aumentado en los últimos años. Una de las principales limitantes de los agricultores para exportar es el uso desmedido de pesticidas, ya que existen requisitos estrictos sobre niveles de contaminantes generados por agroquímicos.",
      "El uso de microorganismos benéficos permite un manejo equilibrado de la relación suelo–planta: contribuyen a la mineralización, incrementan la movilización y disponibilidad de nutrientes, controlan hongos patógenos del suelo, favorecen el desarrollo radicular uniforme y fortalecen el sistema inmunológico de la planta.",
      "El ensayo se llevó a cabo en Chiquimulilla, Santa Rosa, en un área de 15.5 manzanas. La aplicación se realizó al suelo por medio de riego —los microorganismos se aplicaron en el segundo tercio del riego— en tres momentos del ciclo: 15, 25 y 35 días después del trasplante.",
      "Se compararon dos tratamientos: T1 (programa Successo) y T2 (testigo comercial), evaluando el efecto de hongos benéficos y revitalizador radicular sobre la sanidad del suelo, el desarrollo de raíz y los grados brix del fruto en cosecha.",
    ],
    takeaways: [
      "3 aplicaciones al suelo vía riego (15, 25 y 35 DDT)",
      "Mayor población de microorganismos benéficos",
      "Mejor calidad interna del fruto",
    ],
  },
  {
    slug: "ejote-frances-microorganismos-barberena",
    title:
      "Microorganismos aplicados al suelo para el control de plagas y enfermedades en ejote francés",
    category: "Hoja técnica · Septiembre 2024",
    crop: "Ejote francés",
    authors: "Departamento de Ciencias de Cultivo y Protección Vegetal · Barberena, Santa Rosa",
    excerpt:
      "Caso de campo en Barberena: efecto del programa Successo sobre compactación de suelo, desarrollo foliar, índice de clorofila y productividad en ejote francés de exportación.",
    image: beanSoilImg,
    body: [
      "Según AGEXPORT, las exportaciones de ejote francés han alcanzado aproximadamente 80 millones de libras por año, con mercados en Estados Unidos, Canadá, Reino Unido, Holanda y México. El manejo integrado del cultivo es determinante para sostener esa productividad cumpliendo los límites de residuos.",
      "El ensayo se realizó en Barberena, Santa Rosa, aplicando los tratamientos directamente al suelo mediante riego por goteo en el segundo tercio del riego. Se evaluaron dos tratamientos: T1 (programa Successo) y T2 (testigo comercial).",
      "Se midió la compactación del suelo en cada tratamiento por efecto del mejorador de suelo con calcio: la compactación aumenta la densidad y disminuye la porosidad, lo que afecta directamente el rendimiento del cultivo.",
      "Adicionalmente se evaluó el desarrollo del sistema foliar y el índice de clorofila, indicadores de la eficiencia fisiológica de la planta y de su capacidad de sostener carga productiva sin estrés.",
    ],
    takeaways: [
      "Menor compactación y mayor porosidad de suelo",
      "Índice de clorofila superior al testigo comercial",
      "Aplicación sencilla vía riego por goteo",
    ],
  },
  {
    slug: "consorcios-microbianos-reduccion-fertilizacion-cafe",
    title:
      "Consorcios microbianos para reducir la fertilización tradicional en café",
    category: "Boletín informativo 01 · 2023",
    crop: "Café",
    authors: "Jaime Barrios y Alexander Morales · San Juan Alotenango, Sacatepéquez",
    excerpt:
      "Cinco tratamientos en café variedad Marsellesa demostraron que es posible reducir 50% la fertilización tradicional manteniendo rendimiento, grados brix e índice de clorofila.",
    image: coffeeImg,
    body: [
      "El objetivo de la investigación fue determinar la eficiencia del uso de organismos biológicos para disminuir la fertilización tradicional en el cultivo de café variedad Marsellesa. La fertilización tradicional constituye un rubro importante del costo de producción y su eficiencia ha caído porque los suelos carecen de la biología necesaria para nutrir de forma eficiente a la planta.",
      "El ensayo se realizó en una finca de San Juan Alotenango, Sacatepéquez, en 265 metros cuadrados por tratamiento, con 140 plantas por tratamiento y suelos con 8.68% de materia orgánica. Se realizaron dos aplicaciones con intervalo de 50 días, colocando 200 mL de solución por planta.",
      "Los tratamientos evaluados fueron: T1 fertilización tradicional + microorganismos, T2 reducción del 25% de fertilizantes + microorganismos, T3 reducción del 50% + microorganismos, T4 sin fertilización + microorganismos y T5 testigo comercial de la finca.",
      "Después de las biometrías se determinó que el tratamiento tres (T3), con 50% de reducción de fertilizantes más microorganismos, fue eficiente en todos los parámetros evaluados: rendimiento, número de granos por libra, índice de clorofila y grados brix, entre otros indicadores de eficiencia fisiológica de absorción de nutrientes.",
    ],
    takeaways: [
      "50% menos fertilizante sin perder rendimiento",
      "Mejor índice de clorofila y grados brix",
      "Dos aplicaciones al suelo con 50 días de intervalo",
    ],
  },
  {
    slug: "penetri-potencializador-aplicaciones",
    title: "Penetri como potencializador de aplicaciones foliares y al suelo",
    category: "Boletín informativo 02 · 2023",
    crop: "Todos los cultivos",
    authors: "Jaime Barrios y Fernando Nix",
    excerpt:
      "El coadyuvante Penetri reduce la tensión superficial del agua, mejora cobertura y adherencia foliar y aumenta la tasa de infiltración en el suelo.",
    image: leafImg,
    body: [
      "Los coadyuvantes o adyuvantes son sustancias añadidas a las aplicaciones de plaguicidas, fungicidas y productos nutricionales: potencian cada aplicación al lograr mejor cobertura, uniformidad y calidad.",
      "Penetri es un producto formulado por Agroindustrias Successo a base de poliéter polimetilsiloxano polímero, que permite que las aplicaciones tanto foliares como al suelo sean más eficientes al mejorar distribución, penetración y adherencia.",
      "Vía foliar reduce la tensión superficial del agua, generando una gota más plana y distribuida sobre la hoja, con penetración por las membranas y mejor adherencia al objetivo, especialmente en épocas de lluvia; también minimiza la deriva. Dosis: 0.75 – 1.0 mL por litro de agua (150 cc por manzana).",
      "Vía suelo actúa como promotor de la tasa de infiltración de agua en riego por aspersión, goteo y gravedad, incluso en suelos con estructura deteriorada. Dosis: 2.5 – 3.0 mL por litro de agua (300 cc por manzana).",
    ],
    takeaways: [
      "Foliar: 0.75 – 1.0 mL/L de agua",
      "Suelo: 2.5 – 3.0 mL/L de agua",
      "Menor deriva y mayor infiltración",
    ],
  },
  {
    slug: "spartano-manejo-integrado-thrips-gardenia",
    title:
      "Spartano S 45 EW en el manejo integrado de thrips en gardenia",
    category: "Boletín 01 · 2023",
    crop: "Ornamentales",
    authors: "Jaime Barrios, Darwin Alvarez y Javier Gramajo · Homestead, Florida",
    excerpt:
      "Cinco viveros de gardenia en Florida aplicaron Spartano S 45 EW (Metarhizium, Beauveria y Saccharopolyspora spinosa) con reducción significativa de thrips adultos desde la primera aplicación.",
    image: gardeniaImg,
    body: [
      "Los thrips causan daños severos a cultivos en todo el mundo y el control químico va perdiendo efecto por el uso desmedido de moléculas y la falta de rotación adecuada. El Manejo Integrado de Plagas es la herramienta que mantiene las poblaciones en umbrales que no causan daño económico.",
      "El estudio se realizó en cinco viveros de gardenia en Homestead, Florida, donde los thrips estaban causando daños económicos en brotes vegetativos e inflorescencias en formación.",
      "Se aplicó Spartano S 45 EW —bioplaguicida que contiene Metarhizium anisopliae, Beauveria bassiana y Saccharopolyspora spinosa— con frecuencia ajustada según el nivel de infestación registrado en cada vivero.",
      "Los resultados mostraron una reducción significativa de la población de thrips adultos después de la primera aplicación, incrementando el nivel de control en las aplicaciones posteriores y sin generar resistencia dentro del programa de rotación.",
    ],
    takeaways: [
      "Reducción de adultos desde la primera aplicación",
      "Tres agentes biológicos en una formulación",
      "Rotación sin generar resistencia",
    ],
  },
  {
    slug: "thrips-insecto-clave-nurseries-florida",
    title: "Thrips: el insecto clave en nurseries de Florida",
    category: "Boletín informativo 03 · 2023",
    crop: "Ornamentales",
    authors: "Jaime Barrios y Darwin Alvarez",
    excerpt:
      "Conocer el ciclo de vida del thrips —incluida su fase en el suelo— es la base para romper ciclos y controlar la plaga con Metarhizium anisopliae sin generar resistencia.",
    image: thripsImg,
    body: [
      "El thrips es una de las plagas de mayor importancia económica en cualquier plantación agrícola u ornamental por la distribución cosmopolita de sus especies. Daña severamente brotes vegetativos e inflorescencias en formación, limitando la calidad de apariencia hasta en un 100% si no se controla a tiempo.",
      "El control químico va quedando sin efecto por su uso desmedido: la cipermetrina, por ejemplo, ha generado resistencia en muchas especies de thrips por el aumento consecutivo de dosis.",
      "Estudios citados en el boletín indican que las poblaciones de thrips han sido disminuidas gracias a la acción efectiva de Metarhizium anisopliae, principalmente sobre la población adulta. La adición constante de organismos biológicos reduce la población a tratar y genera plantas fisiológicamente más eficientes, al combatir la plaga sin estresar al cultivo.",
      "El ciclo de vida es determinante: los huevos ovopositados en hojas eclosionan en 2-3 días, pasan por dos estados larvarios, preninfa y ninfa antes de llegar a adulto, y completan el ciclo en 10 a 20 días entre 68 y 95 °F. Parte del ciclo —preninfa y ninfa— ocurre en el suelo, por lo que si no se atiende esa fase la población adulta puede volverse incontrolable.",
    ],
    takeaways: [
      "Atender la fase de suelo (preninfa y ninfa)",
      "Ciclo completo en 10 a 20 días",
      "Biológicos dentro de la rotación para evitar resistencia",
    ],
  },
  {
    slug: "evaluacion-metaveria-banano-tortuguilla",
    title: "Evaluación de Metaveria y BioBTBP en banano para el control de tortuguilla",
    category: "Boletín técnico · 2024",
    crop: "Banano",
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
    crop: "Melón",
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
    crop: "Cannabis",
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
    crop: "Multicultivo",
    excerpt:
      "Compilado de resultados obtenidos con Metaveria, TrihB y bioestimulantes en café, banano y hortalizas en distintas regiones de Guatemala.",
    image: fieldAsset.url,
    body: [
      "Durante 2023 acompañamos a productores en Alta Verapaz, Escuintla y Zacapa evaluando el desempeño de nuestro portafolio en condiciones reales de manejo.",
      "En café, la combinación Metaveria + Royano permitió mantener la incidencia de broca y roya en niveles bajos aun en un año climáticamente adverso.",
      "En hortalizas, el uso de TrihB al trasplante marcó una diferencia clara en establecimiento y uniformidad del cultivo.",
      "Este boletín es un recordatorio de que la biología aplicada, cuando es constante y bien acompañada técnicamente, produce resultados reproducibles.",
    ],
  },
];
