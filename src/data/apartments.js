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
]
