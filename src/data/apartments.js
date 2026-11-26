import olivoImg1 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_05_36.webp';
import olivoImg2 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_15_50.webp';
import olivoImg3 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_16_03.webp';
import olivoImg4 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_19_04.webp';
import olivoImg5 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_21_34.webp';
import olivoImg6 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_29_01.webp';
import olivoImg7 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_34_46.webp';
import olivoImg8 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_37_13.webp';
import olivoImg9 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_42_34.webp';
import olivoImg10 from '../assets/webp/ChatGPT Image 1 mar 2026, 18_02_36.webp';
import olivoImg11 from '../assets/webp/ChatGPT Image 1 mar 2026, 18_14_46.webp';
import olivoImg12 from '../assets/webp/ChatGPT Image 1 mar 2026, 18_15_56.webp';
import olivoImg13 from '../assets/webp/ChatGPT Image 1 mar 2026, 18_21_40.webp';
import olivoImg14 from '../assets/webp/ChatGPT Image 1 mar 2026, 18_23_53.webp';

import rovereImg1 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-18_29_49.webp';
import rovereImg2 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-18_31_54.webp';
import rovereImg3 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-18_46_41.webp';
import rovereImg4 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-18_51_15.webp';
import rovereImg5 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-20_28_40.webp';
import rovereImg6 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-20_31_58.webp';
import rovereImg7 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-20_34_48.webp';
import rovereImg8 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-20_41_07.webp';

// Appartamento 3 — Agape Collina
import collinaBagno from '../assets/alloggi/appartamento-3-bagno.jpg';
import collinaCamera1 from '../assets/alloggi/appartamento-3-camera-1.jpg';
import collinaCamera2 from '../assets/alloggi/appartamento-3-camera-2.jpg';
import collinaZonaNotte from '../assets/alloggi/appartamento-3-zona-notte.jpg';

// Appartamento 4 — Agape Bosco
import boscoBagno from '../assets/alloggi/appartamento-4-bagno.jpg';
import boscoCamera1 from '../assets/alloggi/appartamento-4-camera-1.jpg';
import boscoCamera2 from '../assets/alloggi/appartamento-4-camera-2.jpg';
import boscoZonaCucina from '../assets/alloggi/appartamento-4-zona-cucina.jpg';

// Appartamento 6 — Agape Panorama
import panoramaBagno1 from '../assets/alloggi/appartamento-6-bagno-1.jpg';
import panoramaBagno2 from '../assets/alloggi/appartamento-6-bagno-2.jpg';
import panoramaZonaGiorno from '../assets/alloggi/appartamento-6-zona-giorno.jpg';

// Appartamento 7 — Agape Tramonto (chiuso)
import tramontoAngoloCucina from '../assets/alloggi/appartamento-7-angolo-cucina.jpg';
import tramontoBagno from '../assets/alloggi/appartamento-7-bagno.jpg';
import tramontoCamera from '../assets/alloggi/appartamento-7-camera.jpg';
import tramontoZonaNotte from '../assets/alloggi/appartamento-7-zona-notte.jpg';

// Appartamento 8 — Agape Garda (libero dal 01/07/2026)
import gardaAngoloCottura from '../assets/alloggi/appartamento-8-angolo-cottura.jpg';
import gardaBagno from '../assets/alloggi/appartamento-8-bagno.jpg';
import gardaZonaNotte from '../assets/alloggi/appartamento-8-zona-notte.jpg';

export const APARTMENTS = [
    {
        id: 'olivo',
        name: 'Agape Olivo',
        type: 'Monolocale',
        pax: '2 / 4 Pax',
        guests: 4,
        bathrooms: 1,
        desc: `Un nido accogliente con travi a vista e materiali naturali che raccontano la storia del luogo. La luce del mattino filtra attraverso le finestre affacciate sul giardino, creando un'atmosfera calda e rigenerante. Ideale per coppie in cerca di un rifugio intimo e silenzioso a contatto con la natura.`,
        plus: ['Vista giardino', 'Travi a vista', 'Letto matrimoniale', 'Divano letto'],
        amenities: [
            { icon: 'Wifi', label: 'Wi-Fi Veloce' },
            { icon: 'Mountain', label: 'Vista Giardino' },
            { icon: 'Utensils', label: 'Angolo Cottura' },
            { icon: 'Thermometer', label: 'Riscaldamento' },
            { icon: 'Bath', label: 'Bagno Privato' },
            { icon: 'Coffee', label: 'Macchina del Caffè' },
        ],
        images: [
            { url: olivoImg13, category: 'Esterno' },
            { url: olivoImg14, category: 'Esterno' },
            { url: olivoImg9, category: 'Soggiorno' },
            { url: olivoImg8, category: 'Soggiorno' },
            { url: olivoImg7, category: 'Cucina' },
            { url: olivoImg1, category: 'Camera' },
            { url: olivoImg2, category: 'Camera' },
            { url: olivoImg3, category: 'Camera' },
            { url: olivoImg4, category: 'Camera' },
            { url: olivoImg10, category: 'Camera' },
            { url: olivoImg5, category: 'Bagno' },
            { url: olivoImg6, category: 'Bagno' },
            { url: olivoImg11, category: 'Bagno' },
            { url: olivoImg12, category: 'Bagno' },
        ],
    },
    {
        id: 'rovere',
        name: 'Agape Rovere',
        type: 'Monolocale',
        pax: '2 / 4 Pax',
        guests: 4,
        bathrooms: 1,
        desc: `Luminoso e avvolto da materiali naturali come pietra e legno. Il balcone privato vista giardino è il posto perfetto per la colazione con il canto degli uccelli. Funzionale e raffinato, ideale per soggiorni brevi di pura rigenerazione.`,
        plus: ['Balcone privato', 'Set tè e caffè', 'Bagno doccia'],
        amenities: [
            { icon: 'Wifi', label: 'Wi-Fi Veloce' },
            { icon: 'Mountain', label: 'Balcone Vista Bosco' },
            { icon: 'Utensils', label: 'Angolo Cottura' },
            { icon: 'Thermometer', label: 'Riscaldamento' },
            { icon: 'Bath', label: 'Bagno Doccia' },
            { icon: 'Coffee', label: 'Set Tè e Caffè' },
        ],
        images: [
            { url: rovereImg7, category: 'Esterno' },
            { url: rovereImg8, category: 'Natura' },
            { url: rovereImg1, category: 'Camera' },
            { url: rovereImg2, category: 'Camera' },
            { url: rovereImg3, category: 'Camera' },
            { url: rovereImg4, category: 'Camera' },
            { url: rovereImg5, category: 'Bagno' },
            { url: rovereImg6, category: 'Bagno' },
        ],
    },
    {
        id: 'collina',
        name: 'Agape Collina',
        type: 'Appartamento 3',
        pax: '2 / 4 Pax',
        guests: 4,
        bathrooms: 1,
        desc: `Affacciato sulle colline del Monte Baldo, l'Appartamento 3 Agape Collina è un bilocale luminoso con due camere e una zona notte accogliente. Gli arredi in legno e i toni caldi creano un'atmosfera rilassante perfetta per famiglie o gruppi di amici in cerca di pace e natura.`,
        plus: ['Due camere', 'Vista colline', 'Zona notte separata'],
        amenities: [
            { icon: 'Wifi', label: 'Wi-Fi Veloce' },
            { icon: 'Mountain', label: 'Vista Colline' },
            { icon: 'Utensils', label: 'Angolo Cottura' },
            { icon: 'Thermometer', label: 'Riscaldamento' },
            { icon: 'Bath', label: 'Bagno Privato' },
            { icon: 'Coffee', label: 'Set Tè e Caffè' },
        ],
        images: [
            { url: collinaCamera1, category: 'Camera' },
            { url: collinaCamera2, category: 'Camera' },
            { url: collinaZonaNotte, category: 'Zona Notte' },
            { url: collinaBagno, category: 'Bagno' },
        ],
    },
    {
        id: 'bosco',
        name: 'Agape Bosco',
        type: 'Appartamento 4',
        pax: '2 / 4 Pax',
        guests: 4,
        bathrooms: 1,
        desc: `L'Appartamento 4 Agape Bosco immerge gli ospiti nel verde del Monte Baldo con due camere e una zona cucina completa. Lo spazio è progettato per offrire il massimo comfort, con ampie vetrate che portano il paesaggio all'interno della casa.`,
        plus: ['Due camere', 'Zona cucina completa', 'Affaccio sul bosco'],
        amenities: [
            { icon: 'Wifi', label: 'Wi-Fi Veloce' },
            { icon: 'Mountain', label: 'Vista Bosco' },
            { icon: 'Utensils', label: 'Cucina Attrezzata' },
            { icon: 'Thermometer', label: 'Riscaldamento' },
            { icon: 'Bath', label: 'Bagno Privato' },
            { icon: 'Coffee', label: 'Macchina del Caffè' },
        ],
        images: [
            { url: boscoZonaCucina, category: 'Cucina' },
            { url: boscoCamera1, category: 'Camera' },
            { url: boscoCamera2, category: 'Camera' },
            { url: boscoBagno, category: 'Bagno' },
        ],
    },
    {
        id: 'panorama',
        name: 'Agape Panorama',
        type: 'Appartamento 6',
        pax: '2 / 4 Pax',
        guests: 4,
        bathrooms: 2,
        desc: `L'Appartamento 6 Agape Panorama offre una vista mozzafiato sul Lago di Garda e sulle valli circostanti. Con due bagni e un'ampia zona giorno, è la soluzione ideale per chi cerca comfort e spazio in un contesto naturale unico.`,
        plus: ['Due bagni', 'Vista panoramica', 'Zona giorno spaziosa'],
        amenities: [
            { icon: 'Wifi', label: 'Wi-Fi Veloce' },
            { icon: 'Mountain', label: 'Vista Panoramica' },
            { icon: 'Utensils', label: 'Angolo Cottura' },
            { icon: 'Thermometer', label: 'Riscaldamento' },
            { icon: 'Bath', label: 'Due Bagni Privati' },
            { icon: 'Coffee', label: 'Set Tè e Caffè' },
        ],
        images: [
            { url: panoramaZonaGiorno, category: 'Zona Giorno' },
            { url: panoramaBagno1, category: 'Bagno' },
            { url: panoramaBagno2, category: 'Bagno' },
        ],
    },
    {
        id: 'tramonto',
        name: 'Agape Tramonto',
        type: 'Appartamento 7',
        pax: '2 / 4 Pax',
        guests: 4,
        bathrooms: 1,
        availability: { status: 'closed' },
        desc: `L'Appartamento 7 Agape Tramonto è pensato per chi vuole godere dei colori unici del tramonto sul Monte Baldo. Con una camera, zona notte, angolo cucina e bagno, offre un nido raccolto e romantico per coppie in cerca di intimità.`,
        plus: ['Vista tramonto', 'Camera separata', 'Atmosfera romantica'],
        amenities: [
            { icon: 'Wifi', label: 'Wi-Fi Veloce' },
            { icon: 'Mountain', label: 'Vista Tramonto' },
            { icon: 'Utensils', label: 'Angolo Cottura' },
            { icon: 'Thermometer', label: 'Riscaldamento' },
            { icon: 'Bath', label: 'Bagno Privato' },
            { icon: 'Coffee', label: 'Set Tè e Caffè' },
        ],
        images: [
            { url: tramontoCamera, category: 'Camera' },
            { url: tramontoZonaNotte, category: 'Zona Notte' },
            { url: tramontoAngoloCucina, category: 'Cucina' },
            { url: tramontoBagno, category: 'Bagno' },
        ],
    },
    {
        id: 'garda',
        name: 'Agape Garda',
        type: 'Appartamento 8',
        pax: '2 / 4 Pax',
        guests: 4,
        bathrooms: 1,
        availability: { status: 'available_from', date: '2026-07-01' },
        desc: `L'Appartamento 8 Agape Garda è ispirato alle atmosfere del lago, con arredi luminosi e una zona notte accogliente. L'angolo cottura è completo e il bagno privato garantisce tutto il comfort per una vacanza rilassante a due passi dal Garda.`,
        plus: ['Angolo cottura completo', 'Arredi luminosi', 'Comfort lago'],
        amenities: [
            { icon: 'Wifi', label: 'Wi-Fi Veloce' },
            { icon: 'Mountain', label: 'Atmosfera Lago' },
            { icon: 'Utensils', label: 'Angolo Cottura' },
            { icon: 'Thermometer', label: 'Riscaldamento' },
            { icon: 'Bath', label: 'Bagno Privato' },
            { icon: 'Coffee', label: 'Macchina del Caffè' },
        ],
        images: [
            { url: gardaZonaNotte, category: 'Zona Notte' },
            { url: gardaAngoloCottura, category: 'Cucina' },
            { url: gardaBagno, category: 'Bagno' },
        ],
    },
]
