export interface Exercise {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  translation?: string;
  hint?: string;
}

// GAME 1: Ordinal Numbers
export const ORDINAL_DATA: Exercise[] = [
  { id: 'o1', question: 'Primero', options: ['1-ին', '2-րդ', '3-րդ'], correctIndex: 0 },
  { id: 'o2', question: 'Segundo', options: ['1-ին', '2-րդ', '4-րդ'], correctIndex: 1 },
  { id: 'o3', question: 'Tercero', options: ['5-րդ', '2-րդ', '3-րդ'], correctIndex: 2 },
  { id: 'o4', question: 'Cuarto', options: ['4-րդ', '6-րդ', '7-րդ'], correctIndex: 0 },
  { id: 'o5', question: 'Quinto', options: ['3-րդ', '5-րդ', '8-րդ'], correctIndex: 1 },
  { id: 'o6', question: 'Sexto', options: ['10-րդ', '4-րդ', '6-րդ'], correctIndex: 2 },
  { id: 'o7', question: 'Séptimo', options: ['7-րդ', '1-ին', '9-րդ'], correctIndex: 0 },
  { id: 'o8', question: 'Octavo', options: ['2-րդ', '8-րդ', '3-րդ'], correctIndex: 1 },
  { id: 'o9', question: 'Noveno', options: ['6-րդ', '5-րդ', '9-րդ'], correctIndex: 2 },
  { id: 'o10', question: 'Décimo', options: ['10-րդ', '1-ին', '100-րդ'], correctIndex: 0 },
];

// GAME 2: Numbers Guessing (General Numbers)
export const NUMBERS_GUESSING: Exercise[] = [
  { id: 'n1', question: 'Veinte', options: ['10', '20', '30'], correctIndex: 1 },
  { id: 'n2', question: 'Cincuenta', options: ['50', '15', '5'], correctIndex: 0 },
  { id: 'n3', question: 'Cien', options: ['10', '100', '1000'], correctIndex: 1 },
  { id: 'n4', question: 'Quince', options: ['5', '50', '15'], correctIndex: 2 },
  { id: 'n5', question: 'Treinta y dos', options: ['32', '23', '33'], correctIndex: 0 },
  { id: 'n6', question: 'Setenta', options: ['60', '70', '80'], correctIndex: 1 },
  { id: 'n7', question: 'Catorce', options: ['4', '14', '40'], correctIndex: 1 },
  { id: 'n8', question: 'Quinientos', options: ['50', '500', '150'], correctIndex: 1 },
  { id: 'n9', question: 'Noventa y nueve', options: ['99', '19', '90'], correctIndex: 0 },
  { id: 'n10', question: 'Mil', options: ['100', '1000', '10000'], correctIndex: 1 },
];

// GAME 3: Translations
export const TRANSLATIONS_DATA: Exercise[] = [
  { id: 't1', question: '¿Cómo estás?', options: ['Ի՞նչ կա', 'Ինչպե՞ս ես', 'Ո՞վ ես'], correctIndex: 1 },
  { id: 't2', question: 'Tengo hambre', options: ['Քաղցած եմ', 'Ծարավ եմ', 'Հոգնած եմ'], correctIndex: 0 },
  { id: 't3', question: 'Me gusta bailar', options: ['Սիրում եմ երգել', 'Սիրում եմ պարել', 'Սիրում եմ քնել'], correctIndex: 1 },
  { id: 't4', question: 'Hace sol', options: ['Անձրև է գալիս', 'Արևոտ է', 'Քամի է'], correctIndex: 1 },
  { id: 't5', question: '¿Dónde vives?', options: ['Որտե՞ղ ես ապրում', 'Ո՞ւր ես գնում', 'Ի՞նչ ես անում'], correctIndex: 0 },
  { id: 't6', question: 'Es muy caro', options: ['Շատ էժան է', 'Շատ թանկ է', 'Շատ հին է'], correctIndex: 1 },
  { id: 't7', question: 'Necesito ayuda', options: ['Օգնություն է պետք', 'Ջուր է պետք', 'Ժամանակ է պետք'], correctIndex: 0 },
  { id: 't8', question: '¡Qué suerte!', options: ['Ի՞նչ վատ է', 'Ի՞նչ բախտավորություն', 'Ի՞նչ տխուր է'], correctIndex: 1 },
  { id: 't9', question: 'Estoy cansado', options: ['Տխուր եմ', 'Հոգնած եմ', 'Ուրախ եմ'], correctIndex: 1 },
  { id: 't10', question: 'Buen provecho', options: ['Բարի լույս', 'Բարի ախորժակ', 'Բարի երեկո'], correctIndex: 1 },
];

// GAME 4: Invariable Words (Words that don't change gender/number)
export const INVARIABLE_WORDS: Exercise[] = [
  { id: 'i1', question: 'Ո՞րն է անփոփոխ բառ', options: ['Bueno', 'Siempre', 'Niño'], correctIndex: 1, translation: 'Siempre (Միշտ)' },
  { id: 'i2', question: 'Ո՞րն է անփոփոխ բառ', options: ['Aquí', 'Gato', 'Mesa'], correctIndex: 0, translation: 'Aquí (Այստեղ)' },
  { id: 'i3', question: 'Ո՞րն է անփոփոխ բառ', options: ['Rojo', 'Nunca', 'Casa'], correctIndex: 1, translation: 'Nunca (Երբեք)' },
  { id: 'i4', question: 'Ո՞րն է անփոփոխ բառ', options: ['Bien', 'Alto', 'Perro'], correctIndex: 0, translation: 'Bien (Լավ)' },
  { id: 'i5', question: 'Ո՞րն է անփոփոխ բառ', options: ['Ayer', 'Frío', 'Libro'], correctIndex: 0, translation: 'Ayer (Երեկ)' },
  { id: 'i6', question: 'Ո՞րն է անփոփոխ բառ', options: ['Pequeño', 'Cerca', 'Silla'], correctIndex: 1, translation: 'Cerca (Մոտիկ)' },
  { id: 'i7', question: 'Ո՞րն է անփոփոխ բառ', options: ['Lejos', 'Guapo', 'Coche'], correctIndex: 0, translation: 'Lejos (Հեռու)' },
  { id: 'i8', question: 'Ո՞րն է անփոփոխ բառ', options: ['Mucho', 'Muy', 'Claro'], correctIndex: 1, translation: 'Muy (Շատ)' },
  { id: 'i9', question: 'Ո՞րն է անփոփոխ բառ', options: ['Mañana', 'Nuevo', 'Pájaro'], correctIndex: 0, translation: 'Mañana (Վաղը/Առավոտ)' },
  { id: 'i10', question: 'Ո՞րն է անփոփոխ բառ', options: ['Despacio', 'Triste', 'Flor'], correctIndex: 0, translation: 'Despacio (Կամաց)' },
];

export const APP_COLORS = {
  blue: '#3b82f6',
  yellow: '#eab308',
  orange: '#f97316',
  darkBlue: '#1e3a8a',
  bg: '#eff6ff',
};
