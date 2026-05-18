import React, { useState, useCallback, useEffect } from 'react';
import { 
  Trophy, 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle,
  Zap,
  Wind,
  Mic2,
  Volume2,
  CloudSun,
  Dumbbell
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

// --- Types ---

type ModuleType = 'por_para' | 'weather' | 'hablar_decir' | 'oir_escuchar' | 'puzzle_3d' | 'audio_story';

interface Challenge {
  id: number;
  es: string;
  am: string;
  options: string[];
  correct: string;
  explanation: string;
  image: string;
  audioText?: string;
}

interface ModuleData {
  title: string;
  description: string;
  icon: React.ReactNode;
  challenges: Challenge[];
}

// --- Data ---

const MODULES: Record<ModuleType, ModuleData> = {
  por_para: {
    title: "Por vs Para",
    description: "Նպատակ թե՞ պատճառ: Մարզի՛ր ուղեղդ:",
    icon: <Dumbbell className="text-lime-400" />,
    challenges: [
      {
        id: 1,
        es: "Esto es ____ ti.",
        am: "Սա քեզ համար է:",
        options: ["por", "para"],
        correct: "para",
        explanation: "Para-ն օգտագործվում է նպատակի դեպքում (հասցեատեր):",
        image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=400"
      },
      {
        id: 2,
        es: "Gracias ____ la ayuda.",
        am: "Շնորհակալություն օգնության համար:",
        options: ["por", "para"],
        correct: "por",
        explanation: "Por-ն օգտագործվում է շնորհակալություն հայտնելիս կամ պատճառ նշելիս:",
        image: "https://images.unsplash.com/photo-1542887800-faca0261c9e1?q=80&w=400"
      },
      {
        id: 3,
        es: "Estudio ____ aprender.",
        am: "Ես սովորում եմ սովորելու համար (նպատակ):",
        options: ["por", "para"],
        correct: "para",
        explanation: "Para + anorosh bay = նպատակ:",
        image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=400"
      },
      {
        id: 4,
        es: "Trabajo ____ tres horas.",
        am: "Ես աշխատում եմ երեք ժամ:",
        options: ["por", "para"],
        correct: "por",
        explanation: "Por-ը օգտագործվում է ժամանակի տևողությունը նշելու համար:",
        image: "https://images.unsplash.com/photo-1495480137269-ff29bd0a695c?q=80&w=400"
      },
      {
        id: 5,
        es: "Salgo ____ Madrid.",
        am: "Ես մեկնում եմ Մադրիդ (ուղղություն):",
        options: ["por", "para"],
        correct: "para",
        explanation: "Para-ն օգտագործվում է վերջնակետը կամ ուղղությունը նշելու համար:",
        image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=400"
      },
      {
        id: 6,
        es: "No salgo ____ la lluvia.",
        am: "Ես դուրս չեմ գալիս անձրևի պատճառով:",
        options: ["por", "para"],
        correct: "por",
        explanation: "Por-ն օգտագործվում է պատճառը նշելու համար:",
        image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=400"
      },
      {
        id: 7,
        es: "Cambio mi pan ____ tu queso.",
        am: "Ես փոխում եմ իմ հացը քո պանրի հետ:",
        options: ["por", "para"],
        correct: "por",
        explanation: "Por-ն օգտագործվում է փոխանակման կամ առևտրի դեպքում:",
        image: "https://images.unsplash.com/photo-1550583724-125581f77833?q=80&w=400"
      },
      {
        id: 8,
        es: "____ mí, el fútbol es vida.",
        am: "Ինձ համար (ըստ իս) ֆուտբոլը կյանք է:",
        options: ["Por", "Para"],
        correct: "Para",
        explanation: "Para-ն օգտագործվում է կարծիք հայտնելիս:",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=400"
      },
      {
        id: 9,
        es: "La tarea es ____ el lunes.",
        am: "Տնային աշխատանքը երկուշաբթի օրվա համար է (deadline):",
        options: ["por", "para"],
        correct: "para",
        explanation: "Para-ն օգտագործվում է վերջնաժամկետը նշելու համար:",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=400"
      },
      {
        id: 10,
        es: "Hablamos ____ teléfono.",
        am: "Մենք խոսում ենք հեռախոսով (միջոց):",
        options: ["por", "para"],
        correct: "por",
        explanation: "Por-ն օգտագործվում է միջոցը կամ ճանապարհը նշելու համար:",
        image: "https://images.unsplash.com/photo-1520923642038-b4259ace9389?q=80&w=400"
      }
    ]
  },
  weather: {
    title: "El Tiempo",
    description: "Hace, Hay, Está: Եղանակի կառավարում:",
    icon: <CloudSun className="text-lime-400" />,
    challenges: [
      {
        id: 1,
        es: "____ calor hoy.",
        am: "Այսօր տաք է:",
        options: ["Hace", "Hay", "Está"],
        correct: "Hace",
        explanation: "Hace-ն օգտագործվում է ջերմաստիճանի և ընդհանուր եղանակային երևույթների համար:",
        image: "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=400"
      },
      {
        id: 2,
        es: "____ niebla.",
        am: "Մառախուղ է (մառախուղ կա):",
        options: ["Hace", "Hay", "Está"],
        correct: "Hay",
        explanation: "Hay (haber) օգտագործվում է տեսանելիության երևույթների համար (մառախուղ, փոշի):",
        image: "https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?q=80&w=400"
      },
      {
        id: 3,
        es: "El cielo ____ nublado.",
        am: "Երկինքը ամպամած է:",
        options: ["hace", "hay", "está"],
        correct: "está",
        explanation: "Está (estar) օգտագործվում է ընթացիկ վիճակը նկարագրելու համար:",
        image: "https://images.unsplash.com/photo-1534088568595-a066f7104218?q=80&w=400"
      },
      {
        id: 4,
        es: "____ viento en la playa.",
        am: "Լողափին քամի է:",
        options: ["Hace", "Hay", "Está"],
        correct: "Hace",
        explanation: "Hace-ն օգտագործվում է քամին նշելու համար (hace viento):",
        image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?q=80&w=400"
      },
      {
        id: 5,
        es: "____ mucha nieve.",
        am: "Շատ ձյուն կա:",
        options: ["Hace", "Hay", "Está"],
        correct: "Hay",
        explanation: "Hay-ը օգտագործվում է գոյականների հետ՝ ցույց տալու համար, թե ինչ կա դրսում (ձյուն, անձրև և այլն):",
        image: "https://images.unsplash.com/photo-1483354483454-4cd359948304?q=80&w=400"
      },
      {
        id: 6,
        es: "El día ____ despejado.",
        am: "Օրը պարզ է (անամպ):",
        options: ["hace", "hay", "está"],
        correct: "está",
        explanation: "Está-ն նկարագրում է օրվա ընթացիկ վիճակը (despejado):",
        image: "https://images.unsplash.com/photo-1506466010722-395aa2bef877?q=80&w=400"
      },
      {
        id: 7,
        es: "____ frío en invierno.",
        am: "Ձմռանը ցուրտ է:",
        options: ["Hace", "Hay", "Está"],
        correct: "Hace",
        explanation: "Ցուրտը և տաքը նշվում են Hace բայով:",
        image: "https://images.unsplash.com/photo-1418985991508-e473a4496a0b?q=80&w=400"
      },
      {
        id: 8,
        es: "____ mucha humedad.",
        am: "Շատ խոնավություն կա:",
        options: ["Hace", "Hay", "Está"],
        correct: "Hay",
        explanation: "Hay mucha humedad - Խոնավությունը գոյական է, օգտագործում ենք Hay:",
        image: "https://images.unsplash.com/photo-1493311676233-91aa2abd45a5?q=80&w=400"
      },
      {
        id: 9,
        es: "____ lloviendo ahora.",
        am: "Հիմա անձրև է գալիս:",
        options: ["Hace", "Hay", "Está"],
        correct: "Está",
        explanation: "Está lloviendo - Շարունակական գործողության համար (ando/iendo) օգտագործում ենք Está:",
        image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=400"
      },
      {
        id: 10,
        es: "____ buen tiempo.",
        am: "Լավ եղանակ է:",
        options: ["Hace", "Hay", "Está"],
        correct: "Hace",
        explanation: "Hace buen tiempo - Լավ կամ վատ եղանակի դեպքում օգտագործում ենք Hace:",
        image: "https://images.unsplash.com/photo-1470252649358-969ead6bb46d?q=80&w=400"
      }
    ]
  },
  hablar_decir: {
    title: "Hablar vs Decir",
    description: "Խոսել թե՞ ասել: Գտի՛ր տարբերությունը:",
    icon: <Mic2 className="text-lime-400" />,
    challenges: [
      {
        id: 1,
        es: "Yo ____ español.",
        am: "Ես խոսում եմ իսպաներեն:",
        options: ["hablo", "digo"],
        correct: "hablo",
        explanation: "Hablar-ը օգտագործվում է լեզվով խոսելու կամ խոսակցության ընդհանուր գործողության համար:",
        image: "https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?q=80&w=400"
      },
      {
        id: 2,
        es: "Ella ____ la verdad.",
        am: "Նա ասում է ճշմարտությունը:",
        options: ["habla", "dice"],
        correct: "dice",
        explanation: "Decir-ը օգտագործվում է կոնկրետ տեղեկություն կամ բառեր հաղորդելու համար:",
        image: "https://images.unsplash.com/photo-1549416878-b9ca35c2d47b?q=80&w=400"
      },
      {
        id: 3,
        es: "Yo ____ con Pedro.",
        am: "Ես խոսում եմ Պեդրոյի հետ:",
        options: ["hablo", "digo"],
        correct: "hablo",
        explanation: "Hablar con alguien - Մեկի հետ խոսել:",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=400"
      },
      {
        id: 4,
        es: "No ____ mentiras.",
        am: "Ստեր մի՛ ասա (ճիշտը ասա):",
        options: ["hables", "digas"],
        correct: "digas",
        explanation: "Decir mentiras - Սուտ ասել:",
        image: "https://images.unsplash.com/photo-1589252392322-d00db193077d?q=80&w=400"
      },
      {
        id: 5,
        es: "Te ____ un secreto.",
        am: "Ես քեզ մի գաղտնիք եմ ասում:",
        options: ["hablo", "digo"],
        correct: "digo",
        explanation: "Decir algo a alguien - Մեկին ինչ-որ բան հայտնել:",
        image: "https://images.unsplash.com/photo-1543362906-ac3cd4486626?q=80&w=400"
      },
      {
        id: 6,
        es: "El profesor ____ mucho.",
        am: "Պրոֆեսորը շատ է խոսում:",
        options: ["habla", "dice"],
        correct: "habla",
        explanation: "Hablar-ը վերաբերում է խոսելու ընդհանուր գործունեությանը:",
        image: "https://images.unsplash.com/photo-1544717305-275252f57d38?q=80&w=400"
      },
      {
        id: 7,
        es: "____ tu nombre.",
        am: "Ասա՛ քո անունը:",
        options: ["Habla", "Di"],
        correct: "Di",
        explanation: "Di-ն DECIR բայի հրամայականն է:",
        image: "https://images.unsplash.com/photo-1516534775068-ba3e84529519?q=80&w=400"
      },
      {
        id: 8,
        es: "____ por teléfono.",
        am: "Նա խոսում է հեռախոսով:",
        options: ["Habla", "Dice"],
        correct: "Habla",
        explanation: "Hablar por teléfono - Հեռախոսով զրուցել:",
        image: "https://images.unsplash.com/photo-1520923642038-b4259ace9389?q=80&w=400"
      },
      {
        id: 9,
        es: "Ellos ____ adiós.",
        am: "Նրանք հրաժեշտ են տալիս (ասում են՝ մնաս բարով):",
        options: ["hablan", "dicen"],
        correct: "dicen",
        explanation: "Decir adiós - Հրաժեշտ տալ:",
        image: "https://images.unsplash.com/photo-1490730141103-6ac27d020028?q=80&w=400"
      },
      {
        id: 10,
        es: "____ más despacio.",
        am: "Խոսի՛ր ավելի դանդաղ:",
        options: ["Habla", "Di"],
        correct: "Habla",
        explanation: "Hablar + adverbio (խոսելու ձևը):",
        image: "https://images.unsplash.com/photo-1518556637318-7b9525413009?q=80&w=400"
      }
    ]
  },
  oir_escuchar: {
    title: "Oír vs Escuchar",
    description: "Լսել թե՞ ականջ դնել: Մարզի՛ր լսողությունդ:",
    icon: <Volume2 className="text-lime-400" />,
    challenges: [
      {
        id: 1,
        es: "____ música en mi cuarto.",
        am: "Ես երաժշտություն եմ լսում (ականջ եմ դնում):",
        options: ["Oigo", "Escucho"],
        correct: "Escucho",
        explanation: "Escuchar-ը նշանակում է ուշադրությամբ լսել:",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400"
      },
      {
        id: 2,
        es: "¿No ____ ese ruido?",
        am: "Դու չե՞ս լսում (ձայնը հասնո՞ւմ է քեզ) այդ աղմուկը:",
        options: ["oyes", "escuchas"],
        correct: "oyes",
        explanation: "Oír-ը նշանակում է ունենալ լսողական ընկալում (պարզապես ձայնը լսել):",
        image: "https://images.unsplash.com/photo-1534533983088-61273cfccb67?q=80&w=400"
      },
      {
        id: 3,
        es: "____ un podcast interesante.",
        am: "Ես մի հետաքրքիր փոդքասթ եմ լսում:",
        options: ["Oigo", "Escucho"],
        correct: "Escucho",
        explanation: "Escuchar - երբ մենք ուղղորդված լսում ենք ինչ-որ բան:",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=400"
      },
      {
        id: 4,
        es: "____ los pájaros cantar.",
        am: "Ես լսում եմ թռչունների երգը (ձայնը գալիս է):",
        options: ["Oigo", "Escucho"],
        correct: "Oigo",
        explanation: "Oír - երբ ձայնն ինքնաբերաբար հասնում է մեր ականջին:",
        image: "https://images.unsplash.com/photo-1444464666168-49d633b867ad?q=80&w=400"
      },
      {
        id: 5,
        es: "____ al maestro en clase.",
        am: "Ես լսում եմ ուսուցչին դասի ժամանակ (ուշադիր):",
        options: ["Oigo", "Escucho"],
        correct: "Escucho",
        explanation: "Escuchar - ուշադրություն դարձնել խոսքին:",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=400"
      },
      {
        id: 6,
        es: "____ un trueno fuerte.",
        am: "Ես ուժեղ որոտ լսեցի (ձայնը լսվեց):",
        options: ["Oigo", "Escucho"],
        correct: "Oigo",
        explanation: "Oír - ֆիզիկական լսողություն:",
        image: "https://images.unsplash.com/photo-1510930438548-36034606216d?q=80&w=400"
      },
      {
        id: 7,
        es: "____ la radio por la mañana.",
        am: "Առավոտյան ես լսում եմ ռադիո:",
        options: ["Oigo", "Escucho"],
        correct: "Escucho",
        explanation: "Escuchar - որպես սովորություն կամ գործողություն:",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400"
      },
      {
        id: 8,
        es: "____ voces en la calle.",
        am: "Փողոցում ձայներ եմ լսում:",
        options: ["Oigo", "Escucho"],
        correct: "Oigo",
        explanation: "Oír - երբ պարզապես ընկալում ենք աղմուկը:",
        image: "https://images.unsplash.com/photo-1477281765962-ef34e8bb0967?q=80&w=400"
      },
      {
        id: 9,
        es: "No me ____ cuando hablo.",
        am: "Դու ինձ չես լսում (ուշադրություն չես դարձնում), երբ ես խոսում եմ:",
        options: ["oyes", "escuchas"],
        correct: "escuchas",
        explanation: "Escuchar - ընկալել իմաստը և ուշադրություն դարձնել:",
        image: "https://images.unsplash.com/photo-1516726817505-f5ed825624d8?q=80&w=400"
      },
      {
        id: 10,
        es: "El doctor ____ mi corazón.",
        am: "Բժիշկը լսում է իմ սիրտը:",
        options: ["oye", "escucha"],
        correct: "escucha",
        explanation: "Escucha - որովհետև բժիշկը ուշադիր հետազոտում է ձայնը:",
        image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=400"
      }
    ]
  },
  puzzle_3d: {
    title: "Puzzle 3D",
    description: "Կառուցի՛ր նախադասությունը: 3D մարզում:",
    icon: <Zap className="text-lime-400" />,
    challenges: [
      {
        id: 1,
        es: "El fútbol es mi vida.",
        am: "Ֆուտբոլը իմ կյանքն է:",
        options: ["es", "El", "vida", "mi", "fútbol"],
        correct: "El fútbol es mi vida",
        explanation: "Նախադասության ճիշտ կառուցվածքը: Հիշի՛ր հոդը և բայը:",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=400"
      },
      {
        id: 2,
        es: "Pedro juega al tenis hoy.",
        am: "Պեդրոն այսօր թենիս է խաղում:",
        options: ["hoy", "juega", "al", "Pedro", "tenis"],
        correct: "Pedro juega al tenis hoy",
        explanation: "Սուբյեկտ + Բայ + Լրացում: Այսօր (hoy) սովորաբար վերջում է:",
        image: "https://images.unsplash.com/photo-1592656670411-2918b7ed4745?q=80&w=400"
      },
      {
        id: 3,
        es: "Me gusta ver el partido.",
        am: "Ինձ դուր է գալիս դիտել խաղը:",
        options: ["el", "gusta", "ver", "Me", "partido"],
        correct: "Me gusta ver el partido",
        explanation: "Gustar բայը պահանջում է Me/Te/Le դերանունը:",
        image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=400"
      },
      {
        id: 4,
        es: "Mañana vamos al gimnasio.",
        am: "Վաղը մենք գնում ենք մարզասրահ:",
        options: ["al", "vamos", "gimnasio", "Mañana"],
        correct: "Mañana vamos al gimnasio",
        explanation: "Ir a + el = al: Միաձուլումը կարևոր է:",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400"
      },
      {
        id: 5,
        es: "Tengo una pelota nueva.",
        am: "Ես ունեմ նոր գնդակ:",
        options: ["pelota", "Tengo", "nueva", "una"],
        correct: "Tengo una pelota nueva",
        explanation: "Անորոշ հոդը (una) դրվում է գոյականից առաջ, իսկ ածականը (nueva)՝ հետո:",
        image: "https://images.unsplash.com/photo-1518775053278-5a569f0be353?q=80&w=400"
      },
      {
        id: 6,
        es: "Corro diez kilómetros cada día.",
        am: "Ես վազում եմ տասը կիլոմետր ամեն օր:",
        options: ["día", "diez", "kilómetros", "cada", "Corro"],
        correct: "Corro diez kilómetros cada día",
        explanation: "Cada día նշանակում է «ամեն օր» և հաճախ դրվում է վերջում:",
        image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=400"
      },
      {
        id: 7,
        es: "Mi equipo favorito gana siempre.",
        am: "Իմ սիրելի թիմը միշտ հաղթում է:",
        options: ["favorito", "gana", "Mi", "equipo", "siempre"],
        correct: "Mi equipo favorito gana siempre",
        explanation: "Gana-ն (հաղթել) հաջորդում է սուբյեկտին (equipo favorito):",
        image: "https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=400"
      },
      {
        id: 8,
        es: "Necesito agua para entrenar.",
        am: "Ինձ ջուր է պետք մարզվելու համար:",
        options: ["entrenar", "agua", "Necesito", "para"],
        correct: "Necesito agua para entrenar",
        explanation: "Para-ն այստեղ ցույց է տալիս նպատակակետը (մարզվելը):",
        image: "https://images.unsplash.com/photo-1523362622666-4c5999312953?q=80&w=400"
      },
      {
        id: 9,
        es: "Juan corre muy rápido hoy.",
        am: "Խուանը այսօր շատ արագ է վազում:",
        options: ["muy", "Juan", "rápido", "corre", "hoy"],
        correct: "Juan corre muy rápido hoy",
        explanation: "Adverb-ները (muy rápido) լրացնում են բային (corre):",
        image: "https://images.unsplash.com/photo-1530143311094-34d807799e8f?q=80&w=400"
      },
      {
        id: 10,
        es: "Queremos ganar el campeonato.",
        am: "Մենք ուզում ենք հաղթել առաջնությունը:",
        options: ["ganar", "campeonato", "Queremos", "el"],
        correct: "Queremos ganar el campeonato",
        explanation: "Երկու բայերի դեպքում առաջինը խոնարհվում է, երկրորդը մնում է անորոշ:",
        image: "https://images.unsplash.com/photo-1552667466-07770ae110d0?q=80&w=400"
      }
    ]
  },
  audio_story: {
    title: "Audio Story",
    description: "Լսի՛ր պատմությունը և պատասխանիր հարցերին:",
    icon: <Volume2 className="text-lime-400" />,
    challenges: [
      {
        id: 1,
        audioText: "Hola, me llamo Pedro. Mañana voy al gimnasio con mi amigo Ernesto. Queremos entrenar para el maratón.",
        es: "¿Con quién va Pedro al gimnasio?",
        am: "Ում հետ է Պեդրոն գնում մարզասրահ:",
        options: ["Con Ernesto", "Con su hermano", "Solo"],
        correct: "Con Ernesto",
        explanation: "Պեդրոն ասաց, որ գնում է իր ընկեր Էռնեստոյի հետ (con mi amigo Ernesto):",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400"
      },
      {
        id: 2,
        audioText: "Ernesto juega al fútbol todos los sábados. El próximo sábado hay un partido importante en la ciudad.",
        es: "¿Cuándo juega Ernesto al fútbol?",
        am: "Ե՞րբ է Էռնեստոն ֆուտբոլ խաղում:",
        options: ["Los domingos", "Todos los sábados", "Mañana"],
        correct: "Todos los sábados",
        explanation: "Էռնեստոն խաղում է ամեն շաբաթ (todos los sábados):",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=400"
      },
      {
        id: 3,
        audioText: "Hoy hace mucho calor. Pedro no quiere correr afuera, prefiere nadar en la piscina del club.",
        es: "¿Qué prefiere hacer Pedro hoy?",
        am: "Ի՞նչ է գերադասում անել Պեդրոն այսօր:",
        options: ["Correr afuera", "Nadar en la piscina", "Dormir"],
        correct: "Nadar en la piscina",
        explanation: "Քանի որ շոգ է, նա նախընտրում է լողալ (preferir nadar):",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=400"
      },
      {
        id: 4,
        audioText: "Ayer hablé con mi abuela por teléfono. Ella dice que va a cocinar una paella deliciosa para el domingo.",
        es: "¿Qué va a cocinar la abuela?",
        am: "Ի՞նչ է պատրաստելու տատիկը:",
        options: ["Una pizza", "Una paella", "Tacos"],
        correct: "Una paella",
        explanation: "Տատիկն ասել է, որ պայելյա է պատրաստելու (una paella deliciosa):",
        image: "https://images.unsplash.com/photo-1534080564607-310f0525149b?q=80&w=400"
      },
      {
        id: 5,
        audioText: "Necesito comprar una pelota nueva porque perdí la mía en el parque ayer.",
        es: "¿Por qué necesita comprar una pelota?",
        am: "Ինչո՞ւ է նրան պետք նոր գնդակ գնել:",
        options: ["Porque no tiene dinero", "Porque perdió la suya", "Porque es un regalo"],
        correct: "Porque perdió la suya",
        explanation: "Նա կորցրել է իր գնդակը զբոսայգում (perdí la mía en el parque):",
        image: "https://images.unsplash.com/photo-1518775053278-5a569f0be353?q=80&w=400"
      },
      {
        id: 6,
        audioText: "Escucho música clásica cuando estudio. Me ayuda a concentrarme mejor.",
        es: "¿Qué escucha cuando estudia?",
        am: "Ի՞նչ է նա լսում, երբ սովորում է:",
        options: ["Rock", "Música clásica", "Nada"],
        correct: "Música clásica",
        explanation: "Նա լսում է դասական երաժշտություն (música clásica):",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400"
      },
      {
        id: 7,
        audioText: "Mañana vamos a Madrid por tren. El viaje dura tres horas y media.",
        es: "¿Cómo van a Madrid?",
        am: "Ինչպե՞ս են նրանք գնում Մադրիդ:",
        options: ["Por avión", "Por tren", "En coche"],
        correct: "Por tren",
        explanation: "Նրանք գնում են գնացքով (por tren):",
        image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=400"
      },
      {
        id: 8,
        audioText: "Mi equipo favorito gana siempre porque entrenamos muy duro cada día.",
        es: "¿Por qué gana siempre el equipo?",
        am: "Ինչո՞ւ է թիմը միշտ հաղթում:",
        options: ["Por suerte", "Porque entrenan duro", "No ganan"],
        correct: "Porque entrenan duro",
        explanation: "Հաղթում են, որովհետև քրտնաջան մարզվում են (entrenamos muy duro):",
        image: "https://images.unsplash.com/photo-1552667466-07770ae110d0?q=80&w=400"
      },
      {
        id: 9,
        audioText: "Está lloviendo. No podemos jugar al tenis hoy, vamos a ver una película en casa.",
        es: "¿Qué van a hacer en lugar de jugar tenis?",
        am: "Ի՞նչ են նրանք անելու թենիս խաղալու փոխարեն:",
        options: ["Jugar al fútbol", "Ver una película", "Dormir"],
        correct: "Ver una película",
        explanation: "Անձրևի պատճառով նրանք ֆիլմ են դիտելու (ver una película en casa):",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=400"
      },
      {
        id: 10,
        audioText: "Tengo que decirte algo: he decidido participar en el triatlón el próximo mes.",
        es: "¿Qué ha decidido hacer?",
        am: "Ի՞նչ է նա որոշել անել:",
        options: ["Correr solo", "Participar en el triatlón", "Nada"],
        correct: "Participar en el triatlón",
        explanation: "Նա որոշել է մասնակցել տրիատլոնի (participar en el triatlón):",
        image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=400"
      }
    ]
  }
};

// --- Subcomponents ---

const CharacterBox = ({ name, message, side = 'left' }: { name: string, message: string, side?: 'left' | 'right' }) => (
  <div className={`flex items-start gap-4 ${side === 'right' ? 'flex-row-reverse' : ''} mb-6`}>
    <div className="relative">
      <div className="w-16 h-16 bg-lime-400 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-2 border-black">
        <span className="font-black text-2xl">{name[0]}</span>
      </div>
    </div>
    <div className={`bg-white border-2 border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative flex-1`}>
      <p className="text-sm font-bold Armenian">{message}</p>
      <div className={`absolute top-4 ${side === 'left' ? '-left-2' : '-right-2'} w-4 h-4 bg-white border-l-2 border-t-2 border-black rotate-45 ${side === 'right' ? 'rotate-[225deg]' : '-rotate-45'}`} />
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleType | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [complete, setComplete] = useState(false);
  const [puzzleOptions, setPuzzleOptions] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);

  const startModule = (type: ModuleType) => {
    setActiveModule(type);
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
    setComplete(false);
    window.speechSynthesis.cancel();

    if (type === 'puzzle_3d') {
      const initial = [...MODULES[type].challenges[0].options];
      setPuzzleOptions(initial.sort(() => Math.random() - 0.5));
    }
  };

  const playAudio = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.85;
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    window.speechSynthesis.speak(utterance);
  };

  const undoWord = (word: string, idx: number) => {
    if (activeModule !== 'puzzle_3d' || isCorrect !== null) return;
    const current = selectedOption ? selectedOption.split(' ') : [];
    const draft = current.filter((_, i) => i !== idx);
    setSelectedOption(draft.length > 0 ? draft.join(' ') : null);
    setPuzzleOptions(prev => [...prev, word]);
  };

  const handleCheck = (option: string, pIdx?: number) => {
    if (activeModule === 'puzzle_3d') {
      if (isCorrect !== null) return;
      const current = selectedOption ? selectedOption.split(' ') : [];
      const draft = [...current, option];
      const newSentence = draft.join(' ');
      setSelectedOption(newSentence);
      
      const newOpts = [...puzzleOptions];
      if (pIdx !== undefined) newOpts.splice(pIdx, 1);
      setPuzzleOptions(newOpts);

      if (newOpts.length === 0) {
        const challenge = MODULES[activeModule].challenges[currentIdx];
        const correct = newSentence.trim() === challenge.correct.trim();
        setIsCorrect(correct);
        if (correct) {
          setScore(s => s + 1);
          if (currentIdx === MODULES[activeModule].challenges.length - 1) {
            confetti({
              particleCount: 150,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#C6FF00', '#000000', '#FFFFFF']
            });
          }
        }
      }
      return;
    }

    if (selectedOption !== null) return;
    
    const module = MODULES[activeModule!];
    const challenge = module.challenges[currentIdx];
    
    setSelectedOption(option);
    const correct = option.toLowerCase() === challenge.correct.toLowerCase();
    setIsCorrect(correct);
    
    if (correct) {
      setScore(s => s + 1);
      if (currentIdx === module.challenges.length - 1) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C6FF00', '#000000', '#FFFFFF']
        });
      }
    }
  };

  const handleNext = () => {
    const module = MODULES[activeModule!];
    if (currentIdx < module.challenges.length - 1) {
      const nextIdx = currentIdx + 1;
      setCurrentIdx(nextIdx);
      setSelectedOption(null);
      setIsCorrect(null);
      
      if (activeModule === 'puzzle_3d') {
        const nextChallenge = module.challenges[nextIdx];
        const initial = [...nextChallenge.options];
        setPuzzleOptions(initial.sort(() => Math.random() - 0.5));
      }
    } else {
      setComplete(true);
    }
  };

  if (!activeModule) {
    return (
      <div className="min-h-screen bg-[#111] text-white font-sans selection:bg-lime-400/30 overflow-x-hidden">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
          body { 
            font-family: 'Space Grotesk', sans-serif;
            background-color: #111;
          }
          .Armenian { font-family: sans-serif; }
          .sporty-grid {
            background-image: 
              linear-gradient(rgba(198, 255, 0, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(198, 255, 0, 0.05) 1px, transparent 1px);
            background-size: 40px 40px;
          }
        `}</style>
        
        <div className="fixed inset-0 sporty-grid pointer-events-none opacity-20" />
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,255,0,0.1),transparent_70%)] pointer-events-none" />

        <header className="p-8 border-b-4 border-black bg-lime-400 relative z-10 shadow-[0_4px_0_0_#000]">
          <div className="max-w-4xl mx-auto flex justify-between items-end">
            <div className="text-black">
              <h1 className="text-6xl font-black italic tracking-tighter uppercase leading-none">Pedro y Ernesto</h1>
              <div className="flex gap-2 items-center mt-2">
                <p className="text-2xl font-bold bg-black text-white inline-block px-4 py-1 -skew-x-12">CONTROL FINAL</p>
                <div className="bg-black text-lime-400 px-3 py-1 font-black italic rounded text-sm">PRO SERIES V1.0</div>
              </div>
            </div>
            <div className="relative inline-block">
               <Zap className="w-16 h-16 fill-black text-black animate-pulse" />
               <div className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full border-2 border-black animate-ping" />
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto p-8 py-16 relative z-10 text-black">
          <CharacterBox 
            name="Pedro" 
            message="Բարև: Ես Պեդրոն եմ: Սա մեր սպորտային լաբորատորիան է: Յուրաքանչյուր մակարդակում ունես 10 հարց: Պատրա՞ստ ես ստանալ քո «5»-ը:" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {(Object.keys(MODULES) as ModuleType[]).map((key) => (
              <button
                key={key}
                onClick={() => startModule(key)}
                className="group relative bg-white border-4 border-black p-8 rounded-[2rem] hover:-translate-y-2 hover:translate-x-2 hover:shadow-[-12px_12px_0px_0px_#C6FF00] transition-all text-left overflow-hidden ring-4 ring-transparent hover:ring-black"
              >
                <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity scale-150 rotate-12">
                  {React.cloneElement(MODULES[key].icon as React.ReactElement, { size: 120 })}
                </div>
                <div className="mb-4 bg-black p-4 inline-block rounded-2xl shadow-[4px_4px_0_0_#C6FF00]">
                  {React.cloneElement(MODULES[key].icon as React.ReactElement, { size: 40 })}
                </div>
                <h3 className="text-3xl font-black uppercase mb-2 italic tracking-tight">{MODULES[key].title}</h3>
                <p className="text-gray-500 font-bold Armenian">{MODULES[key].description}</p>
                <div className="mt-8 flex items-center justify-between">
                   <div className="flex items-center gap-2 font-black italic text-sm">
                      10 DRILLS <div className="w-2 h-2 rounded-full bg-lime-400" /> STAGE 01
                   </div>
                   <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center group-hover:bg-lime-400 group-hover:text-black transition-colors">
                      <ChevronRight />
                   </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-16 border-t-4 border-black/10 pt-16">
            {/* Message removed by request */}
          </div>
        </main>
      </div>
    );
  }

  const activeModuleData = MODULES[activeModule];
  const challenge = activeModuleData.challenges[currentIdx];

  if (complete) {
    return (
      <div className="min-h-screen bg-[#111] flex flex-col items-center justify-center p-8 text-white relative overflow-hidden">
        <div className="fixed inset-0 sporty-grid pointer-events-none opacity-20" />
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white text-black p-12 rounded-[4rem] shadow-[20px_20px_0px_0px_#C6FF00] border-4 border-black text-center max-w-lg w-full relative z-10"
        >
          <div className="mb-8 relative inline-block">
             <Trophy size={120} className="mx-auto text-lime-400 drop-shadow-[4px_4px_0_#000]" />
             <motion.div 
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-4 border-dashed border-lime-400 rounded-full -m-4" 
             />
          </div>
          <h2 className="text-6xl font-black italic uppercase mb-2 tracking-tighter">SUCCESS!</h2>
          <p className="text-3xl font-black bg-black text-lime-400 px-6 py-2 inline-block -skew-x-12 mb-10 border-2 border-lime-400">
            SCORE: {score} / 10
          </p>
          
          <div className="space-y-4">
            <button 
              onClick={() => startModule(activeModule)}
              className="w-full h-24 bg-black text-white text-2xl font-black uppercase rounded-3xl hover:bg-lime-400 hover:text-black transition-all flex items-center justify-center gap-4 border-4 border-black group"
            >
              <RotateCcw className="group-hover:rotate-180 transition-transform duration-500" /> Start Over
            </button>
            <button 
              onClick={() => setActiveModule(null)}
              className="w-full h-24 bg-lime-400 text-black text-2xl font-black uppercase rounded-3xl hover:scale-105 transition-all border-4 border-black shadow-[0_8px_0_0_#000]"
            >
              Lobby
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111] text-white font-sans overflow-x-hidden">
       <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
          body { font-family: 'Space Grotesk', sans-serif; }
          .Armenian { font-family: sans-serif; }
          .sporty-grid {
            background-image: 
              linear-gradient(rgba(198, 255, 0, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(198, 255, 0, 0.05) 1px, transparent 1px);
            background-size: 40px 40px;
          }
        `}</style>

       <div className="fixed inset-0 sporty-grid pointer-events-none opacity-20" />

       <nav className="p-6 border-b-4 border-black flex justify-between items-center bg-black text-white sticky top-0 z-50">
          <button onClick={() => setActiveModule(null)} className="flex items-center gap-2 font-black italic hover:text-lime-400 transition-colors bg-white/10 px-4 py-2 rounded-xl">
            <ChevronLeft /> EXIT
          </button>
          <div className="flex flex-col items-center">
            <span className="font-black italic text-xs uppercase tracking-widest text-lime-400 mb-1">MODULE PROGRESS</span>
            <div className="flex items-center gap-4">
              <span className="font-black italic text-lg uppercase tracking-tight">{activeModuleData.title}</span>
              <div className="h-4 w-48 bg-white/20 rounded-full overflow-hidden border-2 border-white/50">
                <motion.div 
                  className="h-full bg-lime-400" 
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentIdx + 1) / activeModuleData.challenges.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
          <div className="font-black text-2xl italic text-lime-400 bg-white/10 px-6 py-2 rounded-xl">
             <span className="text-white/30 text-sm mr-2 opacity-50 not-italic">STAGE</span>
             {currentIdx + 1}
          </div>
       </nav>

       <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 p-4 sm:p-8 py-8 sm:py-16 relative z-10 text-black">
          {/* Question / Context */}
          <div className="space-y-6 sm:space-y-8">
            <div className="relative">
              <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 bg-lime-400 text-black font-black italic px-4 sm:px-6 py-1 z-10 border-2 sm:border-4 border-black shadow-[3px_3px_0_0_#000] sm:shadow-[4px_4px_0_0_#000]">CONTEXT</div>
              <div className="bg-white border-2 sm:border-4 border-black rounded-3xl sm:rounded-[3rem] overflow-hidden shadow-[8px_8px_0px_0px_rgba(198,255,0,0.5)] sm:shadow-[12px_12px_0px_0px_rgba(198,255,0,0.5)]">
                <div className="relative group">
                  <img 
                    src={challenge.image} 
                    alt="Context" 
                    className="w-full h-48 sm:h-80 object-cover border-b-2 sm:border-b-4 border-black group-hover:scale-105 transition-transform duration-700" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                <div className="p-6 sm:p-10 bg-white">
                  <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.3em] block mb-2 sm:mb-3 Armenian">ՀԱՅԵՐԵՆ</span>
                  <h4 className="text-2xl sm:text-4xl font-black Armenian leading-tight italic tracking-tight">{challenge.am}</h4>
                </div>
              </div>
            </div>

            <CharacterBox 
              name={currentIdx % 2 === 0 ? "Pedro" : "Ernesto"}
              message={activeModule === 'puzzle_3d' ? "Կառուցի՛ր նախադասությունը՝ ընտրելով բառերը ճիշտ հերթականությամբ: (Սեղմի՛ր բառի վրա այն հետ բերելու համար):" : activeModule === 'audio_story' ? "Լսի՛ր պատմությունը և պատասխանիր հարցերին:" : `Լրացրու նախադասությունը: Հիշիր, թե երբ ենք օգտագործում ${challenge.correct.toUpperCase()}-ը:`}
            />
          </div>

          {/* Interaction Area */}
          <div className="space-y-6 sm:space-y-8">
            <div className="bg-black text-white p-6 sm:p-12 rounded-[2rem] sm:rounded-[4rem] shadow-[8px_8px_0px_0px_rgba(255,255,255,0.1)] sm:shadow-[16px_16px_0px_0px_rgba(255,255,255,0.1)] relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-lime-400 -mr-12 -mt-12 sm:-mr-16 sm:-mt-16 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-1000" />
               <div className="space-y-8 sm:space-y-12 relative z-10 font-bold">
                 <div className="text-center">
                    <h2 className="text-2xl sm:text-5xl font-black italic leading-tight tracking-tighter break-words">
                      {activeModule === 'audio_story' && (
                        <div className="mb-8 flex flex-col items-center">
                          <button 
                            onClick={() => playAudio(challenge.audioText!)}
                            className={`w-24 h-24 rounded-full flex items-center justify-center border-4 border-black shadow-[4px_4px_0_0_#98C200] transition-all active:scale-95 ${isPlaying ? 'bg-lime-400 text-black' : 'bg-white text-black hover:bg-lime-400'}`}
                          >
                            {isPlaying ? <Volume2 size={48} className="animate-pulse" /> : <Mic2 size={48} />}
                          </button>
                          <p className="mt-4 text-xs uppercase tracking-[0.3em] font-black text-lime-400/50">Listen to the story</p>
                          <p className="mt-6 text-xl sm:text-3xl font-black text-lime-400 Armenian italic">{challenge.es}</p>
                        </div>
                      )}

                      {activeModule === 'puzzle_3d' ? (
                        <div className="flex flex-wrap justify-center gap-1 sm:gap-2">
                          {selectedOption?.split(' ').map((word, i) => (
                            <motion.span 
                              key={i} 
                              initial={{ scale: 0 }} 
                              animate={{ scale: 1 }}
                              onClick={() => undoWord(word, i)}
                              className="bg-lime-400 text-black px-2 sm:px-3 py-1 rounded border sm:border-2 border-black shadow-[2px_2px_0_0_#000] sm:shadow-[4px_4px_0_0_#000] text-sm sm:text-lg cursor-pointer hover:bg-white hover:text-black transition-colors"
                            >
                              {word}
                            </motion.span>
                          )) || <span className="opacity-30">...</span>}
                        </div>
                      ) : activeModule !== 'audio_story' ? (
                        <>
                          {challenge.es.split('____')[0]}
                          <motion.span 
                            key={selectedOption}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="inline-block mx-2 sm:mx-4 border-b-2 sm:border-b-4 border-lime-400 px-3 sm:px-6 py-0.5 sm:py-1 min-w-[80px] sm:min-w-[140px] text-lime-400 bg-white/5 uppercase shadow-inner"
                          >
                            {selectedOption || '...'}
                          </motion.span>
                          {challenge.es.split('____')[1]}
                        </>
                      ) : null}
                    </h2>
                 </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-6">
                    {(activeModule === 'puzzle_3d' ? puzzleOptions : challenge.options).map((opt, i) => (
                      <button
                        key={`${opt}-${i}`}
                        onClick={() => handleCheck(opt, i)}
                        disabled={activeModule !== 'puzzle_3d' && selectedOption !== null}
                        className={`h-16 sm:h-24 text-lg sm:text-3xl font-black uppercase rounded-2xl sm:rounded-3xl border-2 sm:border-4 transition-all active:scale-95 ${
                          activeModule !== 'puzzle_3d' && selectedOption === opt 
                            ? (isCorrect ? 'bg-lime-400 text-black border-lime-400 shadow-[0_4px_0_0_#98C200] sm:shadow-[0_8px_0_0_#98C200]' : 'bg-red-500 text-white border-red-500 shadow-[0_4px_0_0_#991B1B] sm:shadow-[0_8px_0_0_#991B1B]')
                            : 'bg-white/5 border-white/20 hover:border-lime-400 hover:text-lime-400 hover:bg-white/10'
                        } disabled:cursor-default`}
                      >
                        {opt}
                      </button>
                    ))}
                 </div>

                 {activeModule === 'puzzle_3d' && selectedOption && isCorrect === null && (
                    <div className="text-center">
                      <button 
                        onClick={() => {
                          setSelectedOption(null);
                          setPuzzleOptions([...MODULES.puzzle_3d.challenges[currentIdx].options].sort(() => Math.random() - 0.5));
                        }}
                        className="text-xs font-black uppercase text-lime-400 hover:text-white transition-colors tracking-widest bg-white/10 px-4 py-2 rounded-full border-2 border-white/20"
                      >
                        Reset Puzzle / Սկսել նորից
                      </button>
                    </div>
                 )}

                 <AnimatePresence>
                   {selectedOption && (
                     <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`p-4 sm:p-8 rounded-2xl sm:rounded-3xl border-2 sm:border-4 Armenian ${
                          isCorrect ? 'bg-lime-400 text-black border-black shadow-[4px_4px_0_0_#C6FF00] sm:shadow-[8px_8px_0_0_#C6FF00]' : 'bg-red-500 text-white border-black shadow-[4px_4px_0_0_#991B1B] sm:shadow-[8px_8px_0_0_#991B1B]'
                        }`}
                     >
                        <div className="flex gap-3 sm:gap-4">
                          <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-lg sm:rounded-2xl border-2 sm:border-4 border-black items-center justify-center flex flex-shrink-0 ${isCorrect ? 'bg-white text-black' : 'bg-black text-white'}`}>
                            {isCorrect ? <CheckCircle2 className="w-5 h-5 sm:w-8 sm:h-8" /> : <AlertCircle className="w-5 h-5 sm:w-8 sm:h-8" />}
                          </div>
                          <div>
                            <p className="font-black text-lg sm:text-2xl uppercase italic mb-1 flex items-center gap-2">
                              {isCorrect ? 'BINGO!' : 'FAILED!'}
                            </p>
                            <p className="font-bold text-sm sm:text-lg leading-relaxed">{challenge.explanation}</p>
                          </div>
                        </div>
                     </motion.div>
                   )}
                 </AnimatePresence>

                 {selectedOption && (
                   <motion.button 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    onClick={handleNext}
                    className="w-full h-16 sm:h-24 bg-lime-400 text-black text-xl sm:text-3xl font-black uppercase rounded-2xl sm:rounded-[2rem] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 shadow-[0px_6px_0px_0px_#98C200] sm:shadow-[0px_12px_0px_0px_#98C200] border-2 sm:border-4 border-black"
                   >
                     {currentIdx === activeModuleData.challenges.length - 1 ? 'Finish Results' : 'Next Drill'} <ChevronRight className="w-6 h-6 sm:w-10 sm:h-10" />
                   </motion.button>
                 )}
               </div>
            </div>
            
            {/* Drills tracking */}
            <div className="flex justify-between items-center px-4">
               <div className="flex gap-2">
                  {activeModuleData.challenges.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-2 rounded-full transition-all ${
                        i === currentIdx ? 'w-8 bg-lime-400' : 
                        i < currentIdx ? 'w-4 bg-white/20' : 'w-2 bg-white/5'
                      }`} 
                    />
                  ))}
               </div>
               <span className="text-[10px] font-black uppercase text-white/20 tracking-[0.5em] Armenian italic">Train harder, stay focused</span>
            </div>
          </div>
       </main>
    </div>
  );
}
