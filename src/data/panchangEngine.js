/**
 * Deterministic Year-Wise Vedic Panchang, Festivals, Mithila Vrats & Muhurat Engine.
 * Computes daily Panchang, year-wise Festivals/Mithila Vrats, and year-wise
 * Vivah/Upnayan/Griha Pravesh/Mundan/Namakaran/Vahan Muhurats for any year.
 */

export const CITIES = [
  { id: 'delhi', name: 'New Delhi', nameDeva: 'नई दिल्ली', region: 'Delhi NCR, India', regionDeva: 'दिल्ली, भारत', sanskrit: 'इन्द्रप्रस्थ क्षेत्रे', lat: 28.6139, lon: 77.209, tzOffset: 5.5 },
  { id: 'mumbai', name: 'Mumbai', nameDeva: 'मुम्बई', region: 'Maharashtra, India', regionDeva: 'महाराष्ट्र, भारत', sanskrit: 'मुम्बई नगरे', lat: 19.076, lon: 72.8777, tzOffset: 5.5 },
  { id: 'varanasi', name: 'Varanasi', nameDeva: 'वाराणसी', region: 'Uttar Pradesh, India', regionDeva: 'उत्तर प्रदेश, भारत', sanskrit: 'वाराणसी पुण्यक्षेत्रे', lat: 25.3176, lon: 82.9739, tzOffset: 5.5 },
  { id: 'begusarai', name: 'Begusarai', nameDeva: 'बेगूसराय', region: 'Bihar, India', regionDeva: 'बिहार, भारत', sanskrit: 'बेगूसराय क्षेत्रे', lat: 25.4182, lon: 86.1272, tzOffset: 5.5 },
  { id: 'patna', name: 'Patna', nameDeva: 'पटना', region: 'Bihar, India', regionDeva: 'बिहार, भारत', sanskrit: 'पाटलिपुत्र नगरे', lat: 25.5941, lon: 85.1376, tzOffset: 5.5 },
  { id: 'bengaluru', name: 'Bengaluru', nameDeva: 'बेंगलूरु', region: 'Karnataka, India', regionDeva: 'कर्नाटक, भारत', sanskrit: 'बेंगलूरु नगरे', lat: 12.9716, lon: 77.5946, tzOffset: 5.5 },
  { id: 'ahmedabad', name: 'Ahmedabad', nameDeva: 'अहमदाबाद', region: 'Gujarat, India', regionDeva: 'गुजरात, भारत', sanskrit: 'कर्णावती नगरे', lat: 23.0225, lon: 72.5714, tzOffset: 5.5 },
  { id: 'london', name: 'London', nameDeva: 'लन्दन', region: 'United Kingdom', regionDeva: 'यूनाइटेड किंगडम', sanskrit: 'लन्दन नगरे', lat: 51.5072, lon: -0.1276, tzOffset: 0 },
  { id: 'newyork', name: 'New York', nameDeva: 'न्यूयॉर्क', region: 'United States', regionDeva: 'संयुक्त राज्य अमेरिका', sanskrit: 'न्यूयॉर्क नगरे', lat: 40.7128, lon: -74.006, tzOffset: -5 },
];

export const TITHIS = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima',
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Amavasya',
];

export const TITHI_SANSKRIT = [
  'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी',
  'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी',
  'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पूर्णिमा',
  'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी',
  'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी',
  'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'अमावस्या',
];

export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
  'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
  'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
  'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

export const NAKSHATRAS_DEVA = [
  'अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा',
  'पुनर्वसु', 'पुष्य', 'आश्लेषा', 'मघा', 'पूर्व फाल्गुनी', 'उत्तर फाल्गुनी',
  'हस्त', 'चित्रा', 'स्वाती', 'विशाखा', 'अनुराधा', 'ज्येष्ठा',
  'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा',
  'पूर्व भाद्रपद', 'उत्तर भाद्रपद', 'रेवती',
];

export const YOGAS = [
  'Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda',
  'Sukarma', 'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva',
  'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan',
  'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla',
  'Brahma', 'Indra', 'Vaidhriti',
];

export const YOGAS_DEVA = [
  'विष्कम्भ', 'प्रीति', 'आयुष्मान्', 'सौभाग्य', 'शोभन', 'अतिगण्ड',
  'सुकर्मा', 'धृति', 'शूल', 'गण्ड', 'वृद्धि', 'ध्रुव',
  'व्याघात', 'हर्षण', 'वज्र', 'सिद्धि', 'व्यतीपात', 'वरीयान्',
  'परिघ', 'शिव', 'सिद्ध', 'साध्य', 'शुभ', 'शुक्ल',
  'ब्रह्म', 'इन्द्र', 'वैधृति',
];

export const KARANAS = [
  'Bava', 'Balava', 'Kaulava', 'Taitila', 'Garaja', 'Vanija', 'Vishti (Bhadra)',
  'Shakuni', 'Chatushpada', 'Naga', 'Kimstughna',
];

export const KARANAS_DEVA = [
  'बव', 'बालव', 'कौलव', 'तैतिल', 'गरज', 'वणिज', 'विष्टि (भद्रा)',
  'शकुनि', 'चतुष्पद', 'नाग', 'किंस्तुघ्न',
];

export const VARAS = [
  { en: 'Ravivara', hi: 'रविवार', sa: 'रविवासरः', day: 'Sunday', deity: 'Surya', deityDeva: 'सूर्य', sanskrit: 'रविवासरे' },
  { en: 'Somavara', hi: 'सोमवार', sa: 'सोमवासरः', day: 'Monday', deity: 'Chandra', deityDeva: 'चन्द्र', sanskrit: 'सोमवासरे' },
  { en: 'Mangalavara', hi: 'मंगलवार', sa: 'मङ्गलवासरः', day: 'Tuesday', deity: 'Mangala', deityDeva: 'मङ्गल', sanskrit: 'मङ्गलवासरे' },
  { en: 'Budhavara', hi: 'बुधवार', sa: 'बुधवासरः', day: 'Wednesday', deity: 'Budha', deityDeva: 'बुध', sanskrit: 'बुधवासरे' },
  { en: 'Guruvara', hi: 'गुरुवार', sa: 'गुरुवासरः', day: 'Thursday', deity: 'Brihaspati', deityDeva: 'बृहस्पति', sanskrit: 'गुरुवासरे' },
  { en: 'Shukravara', hi: 'शुक्रवार', sa: 'शुक्रवासरः', day: 'Friday', deity: 'Shukra', deityDeva: 'शुक्र', sanskrit: 'शुक्रवासरे' },
  { en: 'Shanivara', hi: 'शनिवार', sa: 'शनिवासरः', day: 'Saturday', deity: 'Shani', deityDeva: 'शनि', sanskrit: 'शनिवासरे' },
];

// Ordered starting from Chaitra (0) .. Phalguna (11)
export const LUNAR_MASAS = [
  { en: 'Chaitra', hi: 'चैत्र', sa: 'चैत्रः', sanskrit: 'चैत्र मासे' },
  { en: 'Vaishakha', hi: 'वैशाख', sa: 'वैशाखः', sanskrit: 'वैशाख मासे' },
  { en: 'Jyeshtha', hi: 'ज्येष्ठ', sa: 'ज्येष्ठः', sanskrit: 'ज्येष्ठ मासे' },
  { en: 'Ashadha', hi: 'आषाढ़', sa: 'आषाढः', sanskrit: 'आषाढ मासे' },
  { en: 'Shravana', hi: 'श्रावण', sa: 'श्रावणः', sanskrit: 'श्रावण मासे' },
  { en: 'Bhadrapada', hi: 'भाद्रपद', sa: 'भाद्रपदः', sanskrit: 'भाद्रपद मासे' },
  { en: 'Ashwin', hi: 'आश्विन', sa: 'आश्विनः', sanskrit: 'आश्विन मासे' },
  { en: 'Kartika', hi: 'कार्तिक', sa: 'कार्तिकः', sanskrit: 'कार्तिक मासे' },
  { en: 'Margashirsha', hi: 'मार्गशीर्ष', sa: 'मार्गशीर्षः', sanskrit: 'मार्गशीर्ष मासे' },
  { en: 'Pausha', hi: 'पौष', sa: 'पौषः', sanskrit: 'पौष मासे' },
  { en: 'Magha', hi: 'माघ', sa: 'माघः', sanskrit: 'माघ मासे' },
  { en: 'Phalguna', hi: 'फाल्गुन', sa: 'फाल्गुनः', sanskrit: 'फाल्गुन मासे' },
];

// Astronomical constants (Jean Meeus Ch. 25, 28, 47 + Lahiri Chitra Paksha Ayanamsa)
const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const SYNODIC_MONTH_DAYS = 29.530588853;

function norm360(deg) {
  return ((deg % 360) + 360) % 360;
}

function normSigned180(deg) {
  const x = norm360(deg);
  return x > 180 ? x - 360 : x;
}

function getJulianDay(utcMs) {
  return utcMs / 86400000 + 2440587.5;
}

function getLahiriAyanamsa(jd) {
  return 23.857092 + ((jd - 2451545.0) / 365.25) * (50.290966 / 3600);
}

function getSunData(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mrad = M * DEG2RAD;
  const e = 0.016708634 - 0.000042037 * T;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);
  const sunTrueLon = L0 + C;
  const omega = (125.04 - 1934.136 * T) * DEG2RAD;
  const sunAppLon = norm360(sunTrueLon - 0.00569 - 0.00478 * Math.sin(omega));

  const eps = (23.439291 - 0.0130042 * T) * DEG2RAD;
  const declRad = Math.asin(Math.sin(eps) * Math.sin(sunAppLon * DEG2RAD));

  const y = Math.tan(eps / 2) ** 2;
  const L0rad = L0 * DEG2RAD;
  const eotMins =
    4 *
    RAD2DEG *
    (y * Math.sin(2 * L0rad) -
      2 * e * Math.sin(Mrad) +
      4 * e * y * Math.sin(Mrad) * Math.cos(2 * L0rad) -
      0.5 * y * y * Math.sin(4 * L0rad) -
      1.25 * e * e * Math.sin(2 * Mrad));

  return { sunAppLon, declRad, eotMins };
}

function getMoonAppLon(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
  const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T) * DEG2RAD;
  const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T) * DEG2RAD;
  const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T) * DEG2RAD;
  const F = norm360(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T) * DEG2RAD;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;

  const sumL =
    6288774 * Math.sin(Mp) +
    1274027 * Math.sin(2 * D - Mp) +
    658314 * Math.sin(2 * D) +
    213618 * Math.sin(2 * Mp) -
    185116 * E * Math.sin(M) -
    114332 * Math.sin(2 * F) +
    58793 * Math.sin(2 * D - 2 * Mp) +
    57066 * E * Math.sin(2 * D - M - Mp) +
    53322 * Math.sin(2 * D + Mp) +
    45758 * E * Math.sin(2 * D - M) -
    40923 * E * Math.sin(M - Mp) -
    34720 * Math.sin(D) -
    30383 * E * Math.sin(M + Mp) +
    15327 * Math.sin(2 * D - 2 * F) -
    12528 * Math.sin(Mp + 2 * F) +
    10980 * Math.sin(Mp - 2 * F) +
    10675 * Math.sin(4 * D - Mp) +
    10034 * Math.sin(3 * Mp) +
    8548 * Math.sin(4 * D - 2 * Mp) -
    7888 * E * Math.sin(2 * D + M - Mp) -
    6766 * E * Math.sin(2 * D + M) -
    5163 * Math.sin(D - Mp) +
    4987 * E * Math.sin(D + M) +
    4036 * E * Math.sin(2 * D - M + Mp);

  const omega = (125.04 - 1934.136 * T) * DEG2RAD;
  const nutationLon = (-17.20 / 3600) * Math.sin(omega);
  return norm360(Lp + sumL / 1000000 + nutationLon);
}

function getAstroAtUtcMs(utcMs) {
  const jd = getJulianDay(utcMs);
  const { sunAppLon, declRad, eotMins } = getSunData(jd);
  const moonAppLon = getMoonAppLon(jd);
  const ayanamsa = getLahiriAyanamsa(jd);
  const sidSun = norm360(sunAppLon - ayanamsa);
  const sidMoon = norm360(moonAppLon - ayanamsa);
  const elongation = norm360(moonAppLon - sunAppLon);
  return { sunAppLon, moonAppLon, sidSun, sidMoon, elongation, declRad, eotMins };
}

function findCrossingUtcMs(startMs, targetDeg, valueFn, maxHours = 36) {
  let lo = startMs;
  let hi = startMs + maxHours * 3600000;
  // Expand or find bracket where value crosses targetDeg forward
  const startDiff = normSigned180(valueFn(lo) - targetDeg);
  let stepMs = startMs;
  for (let h = 1; h <= maxHours; h++) {
    const testMs = startMs + h * 3600000;
    const diff = normSigned180(valueFn(testMs) - targetDeg);
    if (startDiff <= 0 && diff >= 0) {
      lo = testMs - 3600000;
      hi = testMs;
      break;
    }
    stepMs = testMs;
  }
  if (stepMs === startMs + maxHours * 3600000 && normSigned180(valueFn(hi) - targetDeg) < 0) {
    return hi;
  }
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2;
    const d = normSigned180(valueFn(mid) - targetDeg);
    if (d < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function findPrecedingNewMoonMs(utcMs) {
  const { elongation } = getAstroAtUtcMs(utcMs);
  let estMs = utcMs - (elongation / 360) * SYNODIC_MONTH_DAYS * 86400000;
  for (let i = 0; i < 5; i++) {
    const { elongation: el } = getAstroAtUtcMs(estMs);
    const errDeg = normSigned180(el);
    estMs -= (errDeg / 12.19075) * 86400000;
  }
  return estMs;
}

export function toMinutesStr(minutesFromMidnight) {
  const m = ((Math.round(minutesFromMidnight) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const min = m % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(min).padStart(2, '0')} ${period}`;
}

function formatUtcMsToLocalTime(utcMs, tzOffsetHours) {
  const localMs = utcMs + tzOffsetHours * 3600000;
  const dt = new Date(localMs);
  const h24 = dt.getUTCHours();
  const min = dt.getUTCMinutes();
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(min).padStart(2, '0')} ${period}`;
}

export function formatDuration(totalMinutes, lang = 'en') {
  const hrs = Math.floor(totalMinutes / 60);
  const mins = Math.round(totalMinutes % 60);
  if (lang === 'hi') return `${hrs} घं ${mins} मि`;
  if (lang === 'sa') return `${hrs} होरा ${mins} निमेषाः`;
  return `${hrs}h ${mins}m`;
}

function computeSolarMinutes(date, city) {
  const localNoonUtcMs = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0) - city.tzOffset * 3600000;
  const { declRad, eotMins } = getSunData(getJulianDay(localNoonUtcMs));
  const latRad = city.lat * DEG2RAD;
  const cosH = Math.max(
    -0.96,
    Math.min(0.96, (Math.sin(-0.8333 * DEG2RAD) - Math.sin(latRad) * Math.sin(declRad)) / (Math.cos(latRad) * Math.cos(declRad)))
  );
  const halfDayMins = ((Math.acos(cosH) * RAD2DEG) / 15) * 60;
  const solarNoonMins = 720 + (city.tzOffset * 15 - city.lon) * 4 - eotMins;

  const sunriseMins = Math.round(solarNoonMins - halfDayMins);
  const sunsetMins = Math.round(solarNoonMins + halfDayMins);
  return { sunriseMins, sunsetMins, solarNoonMins: Math.round(solarNoonMins) };
}

const CHOGHADIYA_ORDER = ['Udveg', 'Char', 'Labh', 'Amrit', 'Kaal', 'Shubh', 'Rog'];
const CHOGHADIYA_META = {
  Amrit: {
    nameDeva: 'अमृत',
    quality: 'auspicious',
    label: { en: 'Best', hi: 'सर्वोत्तम', sa: 'सर्वोत्तमम्' },
    desc: {
      en: 'Ideal for all auspicious beginnings',
      hi: 'सभी शुभ कार्यों के आरंभ के लिए सर्वोत्तम',
      sa: 'सर्वशुभकार्यारम्भाय सर्वोत्तमवेला',
    },
  },
  Shubh: {
    nameDeva: 'शुभ',
    quality: 'auspicious',
    label: { en: 'Good', hi: 'शुभ', sa: 'शुभम्' },
    desc: {
      en: 'Favorable for rituals & commitments',
      hi: 'पूजा, अनुष्ठान और संकल्प के लिए अनुकूल',
      sa: 'अनुष्ठान-सङ्कल्पार्थम् अनुकूला वेला',
    },
  },
  Labh: {
    nameDeva: 'लाभ',
    quality: 'auspicious',
    label: { en: 'Gain', hi: 'लाभ', sa: 'लाभः' },
    desc: {
      en: 'Beneficial for business & learning',
      hi: 'व्यापार, विद्या और नए कार्य के लिए लाभकारी',
      sa: 'विद्या-व्यापार-प्रगत्यर्थं लाभप्रदा',
    },
  },
  Char: {
    nameDeva: 'चर',
    quality: 'neutral',
    label: { en: 'Travel', hi: 'चल / यात्रा', sa: 'यात्रा' },
    desc: {
      en: 'Supportive for journeys & movement',
      hi: 'यात्रा और गतिशील कार्यों के लिए सहायक',
      sa: 'यात्रा-गमनागमनाय सहायिका वेला',
    },
  },
  Udveg: {
    nameDeva: 'उद्वेग',
    quality: 'inauspicious',
    label: { en: 'Caution', hi: 'सावधान', sa: 'वर्ज्यम्' },
    desc: {
      en: 'Avoid major new decisions',
      hi: 'बड़े नए निर्णयों से बचें',
      sa: 'महत्त्वपूर्ण-नूतननिर्णयान् परिहरतु',
    },
  },
  Kaal: {
    nameDeva: 'काल',
    quality: 'inauspicious',
    label: { en: 'Avoid', hi: 'अशुभ', sa: 'अशुभम्' },
    desc: {
      en: 'Unsuitable for auspicious work',
      hi: 'नए शुभ कार्यों के लिए अनुपयुक्त',
      sa: 'शुभकार्याय अनुपयुक्ता वेला',
    },
  },
  Rog: {
    nameDeva: 'रोग',
    quality: 'inauspicious',
    label: { en: 'Avoid', hi: 'त्याज्य', sa: 'त्याज्यम्' },
    desc: {
      en: 'Better suited for routine tasks',
      hi: 'केवल दैनिक नियमित कार्यों के लिए उपयुक्त',
      sa: 'नित्यनियमितकार्याय एव उपयुक्ता',
    },
  },
};

const DAY_CHOGHADIYA_START = [0, 3, 6, 2, 5, 1, 4];
const RAHU_KAAL_SLOT = [7, 1, 6, 4, 5, 3, 2];
const YAMAGANDA_SLOT = [4, 3, 2, 1, 0, 6, 5];
const GULIKA_SLOT = [6, 5, 4, 3, 2, 1, 0];

export function getCityName(city, lang = 'en') {
  return lang === 'en' ? city.name : (city.nameDeva || city.name);
}

export function getCityRegion(city, lang = 'en') {
  return lang === 'en' ? city.region : (city.regionDeva || city.region);
}

export function findNearestCity(lat, lon) {
  let best = CITIES[0];
  let minDist = Infinity;
  for (const c of CITIES) {
    const dLat = c.lat - lat;
    const dLon = c.lon - lon;
    const dist = dLat * dLat + dLon * dLon;
    if (dist < minDist) {
      minDist = dist;
      best = c;
    }
  }
  return { city: best, approxKm: Math.round(Math.sqrt(minDist) * 111) };
}

export function buildLiveGpsCity({ lat, lon, name, nameDeva, region, regionDeva, accuracy }) {
  const tzOffset = -(new Date().getTimezoneOffset() / 60);
  const { city: nearest, approxKm } = findNearestCity(lat, lon);
  const resolvedName = name || (approxKm <= 45 ? nearest.name : `GPS (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`);
  const resolvedDeva = nameDeva || (approxKm <= 45 ? nearest.nameDeva : resolvedName);
  const resolvedRegion = region || nearest.region;
  const resolvedRegionDeva = regionDeva || nearest.regionDeva;
  const sanskrit = approxKm <= 45 ? nearest.sanskrit : `${resolvedName} क्षेत्रे`;

  return {
    id: 'gps-live',
    isGps: true,
    name: resolvedName,
    nameDeva: resolvedDeva,
    region: resolvedRegion,
    regionDeva: resolvedRegionDeva,
    sanskrit,
    lat,
    lon,
    tzOffset,
    accuracy: accuracy || null,
  };
}

export async function detectLiveGpsLocation() {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    throw new Error('UNSUPPORTED');
  }

  const pos = await new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 60000,
    });
  });

  const lat = Number(pos.coords.latitude.toFixed(4));
  const lon = Number(pos.coords.longitude.toFixed(4));
  const accuracy = Math.round(pos.coords.accuracy || 0);

  let placeName = '';
  let regionName = '';
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`,
      { signal: controller.signal }
    );
    clearTimeout(timer);
    if (res.ok) {
      const geo = await res.json();
      placeName = geo.city || geo.locality || geo.principalSubdivision || '';
      const parts = [geo.principalSubdivision, geo.countryName].filter(Boolean);
      regionName = parts.join(', ');
    }
  } catch {
    // Graceful fallback
  }

  return buildLiveGpsCity({
    lat,
    lon,
    name: placeName,
    region: regionName,
    accuracy,
  });
}

export function getPanchangForDate(inputDate, city = CITIES[0], tradition = 'purnimanta', lang = 'en') {
  const d = new Date(inputDate.getFullYear(), inputDate.getMonth(), inputDate.getDate(), 12, 0, 0);
  const { sunriseMins, sunsetMins, solarNoonMins } = computeSolarMinutes(d, city);

  // Traditional Udaya Tithi: evaluate lunar & solar longitudes at local Sunrise
  const localMidnightUtcMs = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0) - city.tzOffset * 3600000;
  const sunriseUtcMs = localMidnightUtcMs + sunriseMins * 60000;
  const astro = getAstroAtUtcMs(sunriseUtcMs);

  const rawTithiFloat = astro.elongation / 12;
  const tithiIndex = Math.floor(rawTithiFloat) % 30;
  const tithiProgress = Math.round((rawTithiFloat - Math.floor(rawTithiFloat)) * 100);
  const isShukla = tithiIndex < 15;

  // Exact Tithi End Time via root finding
  const nextTithiTargetDeg = ((tithiIndex + 1) * 12) % 360;
  const tithiEndMs = findCrossingUtcMs(sunriseUtcMs, nextTithiTargetDeg, (ms) => getAstroAtUtcMs(ms).elongation, 36);
  const tithiEndsAt = formatUtcMsToLocalTime(tithiEndMs, city.tzOffset);

  // Hindu Lunar Masa from solar Rashi at preceding Amavasya
  const prevNewMoonMs = findPrecedingNewMoonMs(sunriseUtcMs);
  const { sidSun: sunAtNewMoon } = getAstroAtUtcMs(prevNewMoonMs);
  const solarRashiAtNewMoon = Math.floor(sunAtNewMoon / 30) % 12;
  const amantaMasaIndex = (solarRashiAtNewMoon + 1) % 12;
  const purnimantaMasaIndex = isShukla ? amantaMasaIndex : (amantaMasaIndex + 1) % 12;
  const masaIndex = tradition === 'amanta' ? amantaMasaIndex : purnimantaMasaIndex;
  const monthInfo = LUNAR_MASAS[masaIndex];
  const masa = lang === 'hi' ? monthInfo.hi : lang === 'sa' ? monthInfo.sa : monthInfo.en;

  // Kharmas (Malmas): Sun in Dhanu (240°–270°, rashi 8) or Meena (330°–360°, rashi 11)
  const solarRashiIndex = Math.floor(astro.sidSun / 30) % 12;
  const kharmasType = solarRashiIndex === 8 ? 'dhanu' : solarRashiIndex === 11 ? 'meena' : null;
  const isKharmas = kharmasType !== null;

  // Vikram Samvat turns on Chaitra Shukla Pratipada
  const isBeforeChaitraNewYear = d.getMonth() < 3 && masaIndex >= 9;
  const vikramSamvat = d.getFullYear() + (isBeforeChaitraNewYear ? 56 : 57);

  const pakshaEn = isShukla ? 'Shukla Paksha' : 'Krishna Paksha';
  const pakshaHi = isShukla ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष';
  const pakshaSa = isShukla ? 'शुक्लपक्षः' : 'कृष्णपक्षः';
  const paksha = lang === 'hi' ? pakshaHi : lang === 'sa' ? pakshaSa : pakshaEn;
  const pakshaSanskrit = isShukla ? 'शुक्ल पक्षे' : 'कृष्ण पक्षे';

  const lunarFraction = astro.elongation / 360;
  const illumination = Math.round(((1 - Math.cos(astro.elongation * DEG2RAD)) / 2) * 100);

  // Nakshatra at local Sunrise (sidereal Moon / 13.3333°)
  const nakUnit = 360 / 27;
  const rawNakFloat = astro.sidMoon / nakUnit;
  const nakshatraIndex = Math.floor(rawNakFloat) % 27;
  const nakshatraProgress = Math.round((rawNakFloat - Math.floor(rawNakFloat)) * 100);

  // Yoga = (sidereal Sun + sidereal Moon) / 13.3333°
  const yogaSum = norm360(astro.sidSun + astro.sidMoon);
  const yogaIndex = Math.floor(yogaSum / nakUnit) % 27;

  // Karana = half-Tithi (elongation / 6°), 60 slots per lunar month
  const karanaSlot = Math.floor(astro.elongation / 6) % 60;
  const karanaIndex =
    karanaSlot === 0
      ? 10 // Kimstughna
      : karanaSlot >= 57
        ? karanaSlot - 50 // 57->7 Shakuni, 58->8 Chatushpada, 59->9 Naga
        : (karanaSlot - 1) % 7; // Bava..Vishti

  const weekday = d.getDay();
  const varaObj = VARAS[weekday];
  const dayLength = sunsetMins - sunriseMins;
  const slotLength = dayLength / 8;
  const muhurtaUnit = dayLength / 15;

  // Ashubh Muhurats
  const rahuStart = sunriseMins + RAHU_KAAL_SLOT[weekday] * slotLength;
  const rahuEnd = rahuStart + slotLength;
  const yamaStart = sunriseMins + YAMAGANDA_SLOT[weekday] * slotLength;
  const yamaEnd = yamaStart + slotLength;
  const gulikaStart = sunriseMins + GULIKA_SLOT[weekday] * slotLength;
  const gulikaEnd = gulikaStart + slotLength;
  const durStart = sunriseMins + ((weekday * 2 + 3) % 12) * muhurtaUnit;
  const durEnd = durStart + muhurtaUnit;

  // Shubh Muhurats
  const abhijitStart = solarNoonMins - 24;
  const abhijitEnd = solarNoonMins + 24;
  const brahmaStart = sunriseMins - 96;
  const brahmaEnd = sunriseMins - 48;
  const vijayaStart = sunriseMins + 10 * muhurtaUnit;
  const vijayaEnd = vijayaStart + muhurtaUnit;
  const godhuliStart = sunsetMins - 12;
  const godhuliEnd = sunsetMins + 12;
  const amritOffset = (nakshatraIndex % 7) * 48 + 90;
  const amritStart = sunriseMins + amritOffset;
  const amritEnd = amritStart + 84;

  const startIdx = DAY_CHOGHADIYA_START[weekday];
  const choghadiya = Array.from({ length: 8 }, (_, i) => {
    const key = CHOGHADIYA_ORDER[(startIdx + i) % CHOGHADIYA_ORDER.length];
    const meta = CHOGHADIYA_META[key];
    const start = Math.round(sunriseMins + i * slotLength);
    const end = Math.round(sunriseMins + (i + 1) * slotLength);
    return {
      key,
      name: lang === 'en' ? key : meta.nameDeva,
      startMins: start,
      endMins: end,
      range: `${toMinutesStr(start)} – ${toMinutesStr(end)}`,
      quality: meta.quality,
      label: meta.label[lang] || meta.label.en,
      desc: meta.desc[lang] || meta.desc.en,
    };
  });

  const isEkadashi = tithiIndex === 10 || tithiIndex === 25;
  const isPurnima = tithiIndex === 14;
  const isAmavasya = tithiIndex === 29;

  const dayTagMap = {
    en: isEkadashi ? 'Ekadashi Vrat' : isPurnima ? 'Purnima' : isAmavasya ? 'Amavasya' : isShukla ? 'Auspicious Shukla' : 'Contemplative Krishna',
    hi: isEkadashi ? 'एकादशी व्रत' : isPurnima ? 'पूर्णिमा' : isAmavasya ? 'अमावस्या' : isShukla ? 'शुभ शुक्ल पक्ष' : 'कृष्ण पक्ष',
    sa: isEkadashi ? 'एकादशी व्रतम्' : isPurnima ? 'पूर्णिमा' : isAmavasya ? 'अमावस्या' : isShukla ? 'शुभः शुक्लपक्षः' : 'कृष्णपक्षः',
  };

  const tithiEn = TITHIS[tithiIndex];
  const tithiDeva = TITHI_SANSKRIT[tithiIndex];
  const tithi = lang === 'en' ? tithiEn : tithiDeva;
  const nakshatra = lang === 'en' ? NAKSHATRAS[nakshatraIndex] : NAKSHATRAS_DEVA[nakshatraIndex];
  const yoga = lang === 'en' ? YOGAS[yogaIndex] : YOGAS_DEVA[yogaIndex];
  const karana = lang === 'en' ? KARANAS[karanaIndex] : KARANAS_DEVA[karanaIndex];

  const locale = lang === 'en' ? 'en-US' : 'hi-IN';
  const formattedDate = d.toLocaleDateString(locale, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const shortDate = d.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });

  return {
    date: d,
    formattedDate,
    shortDate,
    tithi,
    tithiEn,
    tithiIndex,
    tithiSanskrit: tithiDeva,
    tithiFull: `${paksha} ${tithi}`,
    tithiProgress,
    tithiEndsAt,
    paksha,
    pakshaSanskrit,
    nakshatra,
    nakshatraIndex,
    nakshatraSanskrit: NAKSHATRAS_DEVA[nakshatraIndex],
    nakshatraProgress,
    yoga,
    karana,
    vara: {
      ...varaObj,
      weekday,
      display: lang === 'hi' ? varaObj.hi : lang === 'sa' ? varaObj.sa : `${varaObj.en} (${varaObj.day})`,
      short: lang === 'hi' ? varaObj.hi : lang === 'sa' ? varaObj.sa : varaObj.en,
      deityDisplay: lang === 'en' ? varaObj.deity : varaObj.deityDeva,
    },
    masa,
    masaIndex,
    purnimantaMasaIndex,
    masaSanskrit: monthInfo.sanskrit,
    vikramSamvat,
    illumination,
    lunarFraction,
    isShukla,
    dayTag: dayTagMap[lang] || dayTagMap.en,
    isEkadashi,
    isPurnima,
    isAmavasya,
    solarRashiIndex,
    isKharmas,
    kharmasType,
    sunriseMins,
    sunsetMins,
    solarNoonMins,
    dayLength,
    sunrise: toMinutesStr(sunriseMins),
    sunset: toMinutesStr(sunsetMins),
    dayDuration: formatDuration(dayLength, lang),
    brahmaMuhurat: `${toMinutesStr(brahmaStart)} – ${toMinutesStr(brahmaEnd)}`,
    abhijitMuhurat: `${toMinutesStr(abhijitStart)} – ${toMinutesStr(abhijitEnd)}`,
    amritKaal: `${toMinutesStr(amritStart)} – ${toMinutesStr(amritEnd)}`,
    vijayaMuhurat: `${toMinutesStr(vijayaStart)} – ${toMinutesStr(vijayaEnd)}`,
    godhuliMuhurat: `${toMinutesStr(godhuliStart)} – ${toMinutesStr(godhuliEnd)}`,
    rahuKaal: `${toMinutesStr(rahuStart)} – ${toMinutesStr(rahuEnd)}`,
    yamaganda: `${toMinutesStr(yamaStart)} – ${toMinutesStr(yamaEnd)}`,
    gulikaKaal: `${toMinutesStr(gulikaStart)} – ${toMinutesStr(gulikaEnd)}`,
    durMuhurat: `${toMinutesStr(durStart)} – ${toMinutesStr(durEnd)}`,
    choghadiya,
  };
}

/**
 * Rule-based Lunar & Solar Festival / Mithila Vrat definitions.
 * Keyed by Purnimanta (masaIndex 0=Chaitra..11=Phalguna, tithiIndex 0..29) or fixed solar day.
 */
const LUNAR_FESTIVAL_RULES = [
  {
    key: 'chaiti-chhath',
    masaIndex: 0, // Chaitra
    tithiIndex: 5, // Shukla Shashthi
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Chaiti Chhath Puja (Sandhya Arghya)', hi: 'चैती छठ महापर्व (संध्या अर्घ्य)', sa: 'चैती-छठ-सूर्यषष्ठी-महापर्व' },
    description: {
      en: 'Bihar’s revered spring Surya Shashthi fast offering Arghya to the setting and rising Sun.',
      hi: 'बिहार की पवित्र लोक आस्था का चैती छठ महापर्व — सूर्य देव एवं छठी मइया को संध्या व प्रातः अर्घ्य।',
      sa: 'बिहारस्य पावनं चैत्र-सूर्यषष्ठीव्रतं सायं-प्रातः अर्घ्यप्रदानं च।',
    },
  },
  {
    key: 'ram-navami',
    masaIndex: 0,
    tithiIndex: 8, // Shukla Navami
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Shri Ram Navami', hi: 'श्री राम नवमी', sa: 'श्रीरामनवमी' },
    description: {
      en: 'Sacred birth anniversary of Prabhu Shri Ram celebrated with Mahaviri Dhwaja and Ramcharitmanas.',
      hi: 'प्रभु श्रीराम के प्राकट्य दिवस पर महावीरी ध्वजा, पूजन एवं अखंड रामचरितमानस पाठ।',
      sa: 'मर्यादापुरुषोत्तमस्य श्रीरामचन्द्रस्य प्राकट्यमहोत्सवः।',
    },
  },
  {
    key: 'akshaya-tritiya',
    masaIndex: 1, // Vaishakha
    tithiIndex: 2, // Shukla Tritiya
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Akshaya Tritiya (Abujh Muhurat)', hi: 'अक्षय तृतीया (सर्वसिद्ध अबूझ मुहूर्त)', sa: 'अक्षयतृतीया (स्वयंसिद्धमुहूर्तः)' },
    description: {
      en: 'Imperishable prosperity day — universal Abujh Muhurat for marriage, charity, and new beginnings.',
      hi: 'अक्षय पुण्य एवं दान का महापर्व — विवाह, गृह प्रवेश और शुभ कार्यों का सर्वसिद्ध अबूझ मुहूर्त।',
      sa: 'सर्वमाङ्गलिककार्याणां स्वयंसिद्ध-अक्षयपुण्यपर्व।',
    },
  },
  {
    key: 'janaki-navami',
    masaIndex: 1,
    tithiIndex: 8, // Shukla Navami
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Janaki Navami (Sita Navami — Mithila)', hi: 'जानकी नवमी / सीता नवमी (मिथिला महापर्व)', sa: 'श्रीजानकीनवमी (मिथिलोदयः)' },
    description: {
      en: 'Sacred appearance anniversary of Maa Janaki (Mata Sita) in Mithila/Sitamarhi, deeply revered across Bihar.',
      hi: 'मिथिला की अधिष्ठात्री देवी माँ जानकी (सीता जी) के प्राकट्य दिवस का बिहार में विशेष उत्सव।',
      sa: 'मिथिलाभूमेः कन्यायाः श्रीजानक्याः पावनः प्राकट्योत्सवः।',
    },
  },
  {
    key: 'vat-savitri',
    masaIndex: 2, // Jyeshtha
    tithiIndex: 29, // Krishna Amavasya
    category: 'Amavasya',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Vat Savitri Vrat (Bar-Sait — Bihar)', hi: 'वट सावित्री व्रत (बरसाइत पूजा — बिहार)', sa: 'वटसावित्रीव्रतम्' },
    description: {
      en: 'Widely observed Bar-Sait Vrat in Bihar & Mithila worshipping the sacred Banyan tree.',
      hi: 'बिहार और मिथिलांचल में सुहागिन महिलाओं द्वारा वट वृक्ष की परिक्रमा व पूजा का प्रमुख पर्व (बरसाइत)।',
      sa: 'अखण्डसौभाग्याय वटवृक्षपूजनस्य पावनं व्रतपर्व।',
    },
  },
  {
    key: 'devshayani-ekadashi',
    masaIndex: 3, // Ashadha
    tithiIndex: 10, // Shukla Ekadashi
    category: 'Ekadashi',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Devshayani Ekadashi (Chaturmasya Vrat)', hi: 'देवशयनी एकादशी एवं चातुर्मास्य व्रत आरंभ', sa: 'देवशयनी एकादशी (चातुर्मास्यव्रतारम्भः)' },
    description: {
      en: 'Marks the start of sacred Chaturmasya Vrat in Mithila; auspicious marriages pause until Devotthani.',
      hi: 'मिथिला में चातुर्मास्य व्रत एवं हरिशयन काल का आरंभ; इसके बाद देवोत्थान एकादशी तक विवाह वर्जित रहते हैं।',
      sa: 'चातुर्मास्यव्रतस्य हरिशयनकालस्य च आरम्भदिनम्।',
    },
  },
  {
    key: 'guru-purnima',
    masaIndex: 3,
    tithiIndex: 14, // Shukla Purnima
    category: 'Purnima',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Guru Purnima (Vyasa Purnima)', hi: 'गुरु पूर्णिमा / व्यास पूर्णिमा', sa: 'गुरुपूर्णिमा (व्यासपूर्णिमा)' },
    description: {
      en: 'Day of gratitude honoring spiritual teachers and Maharshi Veda Vyasa.',
      hi: 'आदि गुरु महर्षि वेदव्यास एवं गुरुजनों के वंदन-पूजन का पावन पर्व।',
      sa: 'महर्षिवेदव्यासस्य गुरुजनानां च वन्दनपर्व।',
    },
  },
  {
    key: 'madhushravani',
    masaIndex: 4, // Shravana
    tithiIndex: 2, // Shukla Tritiya
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Madhushravani Vrat (Mithila Newlywed Vrat)', hi: 'मधुश्रावणी महाव्रत (मिथिला नवविवाहिता पर्व)', sa: 'मधुश्रावणी-व्रतम् (मिथिला)' },
    description: {
      en: 'Signature 15-day Mithila Vrat observed by newlywed Maithil brides honoring Maa Gauri & Nag Devta.',
      hi: 'मिथिलांचल की नवविवाहिताओं का प्रमुख 15 दिवसीय लोकपर्व — फूललोढ़ी, माता गौरी-विषहरा पूजा और टेमी परंपरा।',
      sa: 'मिथिलायाः नवविवाहिताभिः आचरितं पञ्चदशदिवसीयं गौरी-विषहरा-व्रतम्।',
    },
  },
  {
    key: 'nag-panchami',
    masaIndex: 4,
    tithiIndex: 4, // Shukla Panchami
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Nag Panchami & Maa Bishahari Puja (Mithila)', hi: 'नाग पंचमी एवं माँ विषहरी पूजा (मिथिला / बेगूसराय)', sa: 'नागपञ्चमी (श्रीविषहरीपूजनम्)' },
    description: {
      en: 'Celebrated across Begusarai & Mithila with Maa Bishahari Puja and Dudh-Lawa offerings.',
      hi: 'बेगूसराय और मिथिला में माँ विषहरी पूजा, दूध-लावा अर्पण एवं परिवार की मंगल कामना का पावन व्रत।',
      sa: 'नागदेवतायाः श्रीविषहरीदेव्याश्च दुग्ध-लाजा-अर्पणव्रतम्।',
    },
  },
  {
    key: 'shravani-purnima',
    masaIndex: 4,
    tithiIndex: 14, // Shukla Purnima
    category: 'Purnima',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Shravani Purnima, Raksha Bandhan & Upakarma', hi: 'श्रावणी पूर्णिमा, रक्षाबंधन एवं उपाकर्म (जनेऊ परिवर्तन)', sa: 'श्रावणीपूर्णिमा रक्षाबन्धनं उपाकर्म च' },
    description: {
      en: 'Sacred Shravani Upakarma (Janeu renewal) in Mithila Vedic tradition alongside Raksha Bandhan.',
      hi: 'मिथिला परंपरा में यज्ञोपवीत (जनेऊ) परिवर्तन, वेदाध्ययन उपाकर्म एवं भाई-बहन के रक्षाबंधन का पर्व।',
      sa: 'यज्ञोपवीतनवीकरणं वेदोपाकर्म रक्षाबन्धनं च।',
    },
  },
  {
    key: 'hartalika-teej',
    masaIndex: 5, // Bhadrapada
    tithiIndex: 2, // Shukla Tritiya
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Hartalika Teej Vrat (Mithila & Bihar)', hi: 'हरतालिका तीज व्रत (मिथिला एवं बिहार)', sa: 'हरितालिका-तीज-व्रतम्' },
    description: {
      en: 'Devout Nirjala Vrat observed by married women across Mithila & Bihar worshipping Uma-Maheshwar.',
      hi: 'मिथिला व बिहार में सुहागिन महिलाओं द्वारा अखंड सौभाग्य हेतु मिट्टी के गौरी-शंकर पूजन व निर्जला व्रत।',
      sa: 'उमामहेश्वरपूजनात्मकम् अखण्डसौभाग्यप्रदं निर्जलव्रतम्।',
    },
  },
  {
    key: 'chaurchan',
    masaIndex: 5,
    tithiIndex: 3, // Shukla Chaturthi
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Chaurchan / Chauth-Chandra (Signature Mithila Vrat)', hi: 'चौरचन / चौठ-चंदा महाव्रत (मिथिला का विशिष्ट पर्व)', sa: 'चौठ-चन्द्रः / चौरचन-व्रतम् (मिथिला)' },
    description: {
      en: 'Unique signature Mithila & Begusarai Vrat offering earthen-pot curd (Dahi), fruits, and Purukiya to the Moon.',
      hi: 'मिथिलांचल और बेगूसराय का अद्वितीय लोकव्रत — दिनभर उपवास रखकर सायंकाल चंद्रमा को दही, फल व पुरुकिया से अर्घ्य।',
      sa: 'मिथिलायाः विशिष्टं चन्द्रार्घ्यव्रतं दधि-फल-नैवेद्यसमर्पणं च।',
    },
  },
  {
    key: 'anant-chaturdashi',
    masaIndex: 5,
    tithiIndex: 13, // Shukla Chaturdashi
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Anant Chaturdashi Vrat (14-Knot Anant Puja)', hi: 'अनंत चतुर्दशी व्रत (मिथिला परंपरा)', sa: 'अनन्तचतुर्दशी-व्रतम्' },
    description: {
      en: 'Traditional Mithila household Vrat worshipping Lord Anant Padmanabha with 14-knot sacred thread.',
      hi: 'मिथिलांचल में 14 गाँठ वाले अनंत सूत्र के साथ भगवान अनंत पद्मनाभ की कथा व पूजा का प्रमुख व्रत।',
      sa: 'चतुर्दशग्रन्थियुत-अनन्तसूत्रेण श्रीअनन्तपद्मनाभपूजनम्।',
    },
  },
  {
    key: 'jitiya',
    masaIndex: 6, // Ashwin
    tithiIndex: 22, // Krishna Ashtami
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Jitiya (Jivitputrika Vrat — Bihar)', hi: 'जितिया / जीवित्पुत्रिका व्रत (बिहार)', sa: 'जीवित्पुत्रिकाव्रतम्' },
    description: {
      en: 'Nirjala fast observed by mothers across Bihar & Mithila for the longevity and protection of their children.',
      hi: 'बिहार में संतान की दीर्घायु, स्वास्थ्य और रक्षा के लिए माताओं द्वारा रखा जाने वाला कठिन निर्जला व्रत।',
      sa: 'सन्तानस्य दीर्घायुषे रक्षणाय च मातृभिः आचरितं निर्जलव्रतम्।',
    },
  },
  {
    key: 'kojagara',
    masaIndex: 6,
    tithiIndex: 14, // Shukla Purnima
    category: 'Purnima',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Kojagara / Kojagari Purnima (Mithila Makhana-Paan)', hi: 'कोजागरा पर्व (मिथिला का प्रसिद्ध मखाना-पान उत्सव)', sa: 'कोजागर-पूर्णिमा (लक्ष्मीपूजनम्)' },
    description: {
      en: 'Celebrated across Mithila & Begusarai with Maa Lakshmi Puja, Makhana, Paan, Dahi, and honoring newlywed grooms.',
      hi: 'मिथिला और बेगूसराय का प्रसिद्ध कोजागरा — माता लक्ष्मी पूजा, मखाना-पान-दही वितरण और नवविवाहित वर का सम्मान।',
      sa: 'मखान-ताम्बूल-दधि-वितरणसहितं कोजागरलक्ष्मीपूजनपर्व।',
    },
  },
  {
    key: 'bhardutiya',
    masaIndex: 7, // Kartika
    tithiIndex: 1, // Shukla Dwitiya
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Bhardutiya / Godhan (Mithila Bhai Dooj)', hi: 'भरदुतिया / गोधन पूजा (मिथिला भ्रातृद्वितीया)', sa: 'भ्रातृद्वितीया (भरदुतिया-पर्व)' },
    description: {
      en: 'Beloved Mithila Bhratridwitiya ritual where sisters apply pithar & vermilion on brothers’ palms with Bajri blessings.',
      hi: 'मिथिला में बहनें भाइयों की हथेली पर पिठार, पान व सिंदूर लगाकर दीर्घायु का आशीर्वाद (बजरी) देती हैं।',
      sa: 'मिथिलायां भ्रातृदीर्घायुषे भ्रातृद्वितीया-आशीर्वादपर्व।',
    },
  },
  {
    key: 'kartik-chhath',
    masaIndex: 7,
    tithiIndex: 5, // Shukla Shashthi
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Kartik Chhath Mahaparv (Sandhya Arghya)', hi: 'कार्तिक छठ महापर्व (संध्या अर्घ्य — बिहार)', sa: 'कार्तिक-छठ-सूर्यषष्ठी-महापर्व' },
    description: {
      en: 'Bihar’s grandest four-day festival (Nahay-Khay, Kharna, Sandhya Arghya, Usha Arghya) dedicated to Surya Dev & Chhathi Maiya.',
      hi: 'नहाय-खाय, खरना, संध्या अर्घ्य और उषा अर्घ्य — बिहार और बेगूसराय का सबसे बड़ा चार दिवसीय महापर्व।',
      sa: 'बिहारस्य सर्वश्रेष्ठः चतुर्दिवसीय-सूर्योपासना-महापर्वोत्सवः।',
    },
  },
  {
    key: 'akshaya-navami',
    masaIndex: 7,
    tithiIndex: 8, // Shukla Navami
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Akshaya Navami / Amla Navami (Mithila Vrat)', hi: 'अक्षय नवमी / आँवला नवमी व्रत (मिथिला)', sa: 'अक्षयनवमी (आमलकीपूजनम्)' },
    description: {
      en: 'Observed across Mithila & Bihar by worshipping the sacred Amla tree and sharing Satvik meals.',
      hi: 'मिथिला और बिहार में आँवला वृक्ष के नीचे पूजन, परिक्रमा और सात्विक प्रसाद ग्रहण करने का पावन व्रत।',
      sa: 'आमलकीवृक्षपूजन-प्रदक्षिणा-पुण्यप्रदं व्रतम्।',
    },
  },
  {
    key: 'devotthani-ekadashi',
    masaIndex: 7,
    tithiIndex: 10, // Shukla Ekadashi
    category: 'Ekadashi',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Devotthani (Prabodhini) Ekadashi & Tulsi Vivah', hi: 'देवोत्थान (प्रबोधिनी) एकादशी एवं तुलसी विवाह', sa: 'देवोत्थान-प्रबोधिनी-एकादशी तुलसीविवाहश्च' },
    description: {
      en: 'Major Mithila Vrat awakening Lord Vishnu from Chaturmasya, marking Tulsi Vivah and resumption of Vivah & Upnayan Muhurats.',
      hi: 'भगवान विष्णु के योगनिद्रा से जागरण का महाव्रत — मिथिला में तुलसी विवाह व शुभ विवाह-उपनयन का पुनः आरंभ।',
      sa: 'श्रीहरिप्रबोधन-एकादशी माङ्गलिककार्यारम्भपर्व च।',
    },
  },
  {
    key: 'simaria-kartik-purnima',
    masaIndex: 7,
    tithiIndex: 14, // Shukla Purnima
    category: 'Purnima',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Simaria Dham Kartik Snan & Sama Chakeva', hi: 'सिमरिया धाम कार्तिक स्नान, देव दीपावली एवं सामा चकेवा', sa: 'सिमरिया-कार्तिकस्नानं सामा-चकेवा च' },
    description: {
      en: 'Sacred Ganga Snan & Kalpavas culmination at Simaria Ghat (Begusarai, Bihar) and Mithila’s Sama Chakeva celebration.',
      hi: 'बेगूसराय के सिमरिया गंगा घाट पर कार्तिक पूर्णिमा स्नान, देव दीपावली एवं मिथिला का भाई-बहन पर्व सामा चकेवा।',
      sa: 'बेगूसराय-सिमरिया-गङ्गातटे कार्तिकस्नानं सामाचकेवा-उत्सवश्च।',
    },
  },
  {
    key: 'utpanna-ekadashi',
    masaIndex: 8, // Margashirsha
    tithiIndex: 25, // Krishna Ekadashi
    category: 'Ekadashi',
    name: { en: 'Utpanna Ekadashi', hi: 'उत्पन्ना एकादशी', sa: 'उत्पन्ना एकादशी' },
    description: {
      en: 'Fasting day commemorating the origin of Ekadashi Devi and spiritual renewal.',
      hi: 'एकादशी देवी के प्राकट्य और आत्मशुद्धि के लिए रखा जाने वाला पावन व्रत।',
      sa: 'एकादशीदेव्याः प्राकट्यस्मारकं पावनं व्रतदिनम्।',
    },
  },
  {
    key: 'vivah-panchami',
    masaIndex: 8,
    tithiIndex: 4, // Shukla Panchami
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Vivah Panchami (Janakpur & Mithila)', hi: 'विवाह पंचमी (श्रीराम-सीता विवाह उत्सव)', sa: 'विवाहपञ्चमी (श्रीसीताराम-विवाहोत्सवः)' },
    description: {
      en: 'Grand anniversary of the divine marriage of Lord Rama and Mata Sita celebrated across Mithila and Bihar.',
      hi: 'मिथिला और संपूर्ण बिहार में मर्यादा पुरुषोत्तम श्रीराम एवं माता जानकी के पावन विवाहोत्सव के रूप में मनाया जाने वाला पर्व।',
      sa: 'मिथिलायां बिहारप्रदेशे च श्रीसीतारामयोः दिव्यविवाहोत्सवः।',
    },
  },
  {
    key: 'gita-jayanti',
    masaIndex: 8,
    tithiIndex: 10, // Shukla Ekadashi
    category: 'Ekadashi',
    name: { en: 'Mokshada Ekadashi & Gita Jayanti', hi: 'मोक्षदा एकादशी एवं गीता जयंती', sa: 'मोक्षदा एकादशी गीताजयन्ती च' },
    description: {
      en: 'Anniversary of the sacred Bhagavad Gita discourse imparted on Kurukshetra.',
      hi: 'कुरुक्षेत्र में श्रीकृष्ण द्वारा दिए गए पावन श्रीमद्भगवद्गीता उपदेश का स्मरण दिवस।',
      sa: 'कुरुक्षेत्रे प्रदत्तस्य श्रीमद्भगवद्गीतोपदेशस्य पावनः स्मृतिदिवसः।',
    },
  },
  {
    key: 'sakat-chauth',
    masaIndex: 10, // Magha
    tithiIndex: 18, // Krishna Chaturthi
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Sakat Chauth / Tilwa Sankat Vrat (Mithila)', hi: 'सकट चौथ / तिलकुट चौथ व्रत (मिथिला)', sa: 'सङ्कष्टी चतुर्थी (तिलवा-सङ्कट-व्रतम्)' },
    description: {
      en: 'Sacred Mithila mothers’ fast offering sesame-jaggery Tilkut and Arghya to Lord Ganesha & Chandra.',
      hi: 'मिथिलांचल में माताओं द्वारा संतान की मंगलकामना हेतु भगवान गणेश व चंद्रमा को तिलकुट अर्पण कर रखा जाने वाला व्रत।',
      sa: 'सन्तानमङ्गलाय श्रीगणेश-चन्द्रमसोरर्चनात्मकं मिथिलाव्रतम्।',
    },
  },
  {
    key: 'vasant-panchami',
    masaIndex: 10,
    tithiIndex: 4, // Shukla Panchami
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Vasant Panchami (Saraswati Puja)', hi: 'वसंत पंचमी (माँ सरस्वती पूजा)', sa: 'वसन्तपञ्चमी (सरस्वतीपूजनम्)' },
    description: {
      en: 'Major festival across Begusarai and Bihar honoring Devi Saraswati, learning, and an Abujh Shubh Muhurat.',
      hi: 'बिहार और बेगूसराय में विद्या की देवी माँ सरस्वती की भव्य पूजा तथा विवाह-उपनयन का अबूझ शुभ मुहूर्त।',
      sa: 'सरस्वतीपूजनपर्व सर्वेषां शुभकार्याणां च स्वयंसिद्धमुहूर्तः।',
    },
  },
  {
    key: 'maghi-purnima',
    masaIndex: 10,
    tithiIndex: 14, // Shukla Purnima
    category: 'Purnima',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Maghi Purnima Snan & Satyanarayan Vrat', hi: 'माघी पूर्णिमा स्नान एवं सत्यनारायण व्रत (मिथिला)', sa: 'माघीपूर्णिमा गङ्गास्नानं सत्यनारायणव्रतं च' },
    description: {
      en: 'Holy Magha bath at Simaria & Ganga ghats followed by Satyanarayan Katha across Mithila.',
      hi: 'सिमरिया व पावन गंगा घाटों पर माघी स्नान, दान और घर-घर श्री सत्यनारायण पूजा कथा का पर्व।',
      sa: 'गङ्गास्नान-दान-श्रीसत्यनारायणपूजनस्य पावनं पर्व।',
    },
  },
  {
    key: 'maha-shivaratri',
    masaIndex: 11, // Phalguna
    tithiIndex: 28, // Krishna Chaturdashi
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Maha Shivaratri', hi: 'महाशिवरात्रि', sa: 'महाशिवरात्रिः' },
    description: {
      en: 'Great night of Lord Shiva with grand Shiv Barat processions across Begusarai, Garhpura Harigiri Dham, and Bihar.',
      hi: 'बेगूसराय के हरिगिरि धाम (गढ़पुरा) सहित पूरे बिहार में शिव बारात, जलाभिषेक और रात्रि जागरण का महापर्व।',
      sa: 'भगवतः शिवस्य जलाभिषेक-बिल्वपत्रार्पण-रात्रिजागरण-महापर्व।',
    },
  },
  {
    key: 'holi-phagua',
    masaIndex: 11,
    tithiIndex: 14, // Shukla Purnima
    category: 'Festival',
    regionTag: 'Bihar',
    mithilaVrat: true,
    name: { en: 'Holi & Phagua (Chaitra Pratipada)', hi: 'होली एवं फगुआ (चैत्र प्रतिपदा)', sa: 'होलिकोत्सवः (फाल्गुनीपूर्णिमा)' },
    description: {
      en: 'Joyful festival of colors celebrated across Bihar with traditional Phagua folk songs.',
      hi: 'बिहार में पारंपरिक फगुआ गीतों, अबीर-गुलाल और सद्भाव के साथ मनाया जाने वाला रंगों का महापर्व।',
      sa: 'रङ्गैः आनन्देन फाल्गुनगीतैश्च मान्यमानः होलिकोत्सवः।',
    },
  },
];

const festivalYearCache = new Map();
const kharmasYearCache = new Map();

function buildLocalIso(dateObj) {
  return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
}

/**
 * Computes exact Dhanu Kharmas (Pausha Malmas: Sun in Sagittarius) and
 * Meena Kharmas (Chaitra Malmas: Sun in Pisces) date windows touching a given year.
 */
export function getKharmasPeriodsForYear(year, city = CITIES[0]) {
  const key = `${year}-${city.id}`;
  if (kharmasYearCache.has(key)) return kharmasYearCache.get(key);

  const scanStart = new Date(year - 1, 11, 1);
  const scanEnd = new Date(year + 1, 0, 25);
  const periods = [];
  let current = null;

  for (let cur = new Date(scanStart); cur <= scanEnd; cur.setDate(cur.getDate() + 1)) {
    const pEn = getPanchangForDate(cur, city, 'purnimanta', 'en');
    const iso = buildLocalIso(cur);

    if (pEn.isKharmas) {
      if (!current || current.type !== pEn.kharmasType) {
        if (current) {
          current.endsOnDate = iso;
          periods.push(current);
        }
        current = {
          type: pEn.kharmasType,
          startDate: iso,
          endDate: iso,
          endsOnDate: iso,
          days: 1,
        };
      } else {
        current.endDate = iso;
        current.days += 1;
      }
    } else if (current) {
      current.endsOnDate = iso;
      periods.push(current);
      current = null;
    }
  }

  const targetPrefix = `${year}-`;
  const relevant = periods
    .filter(
      (p) =>
        p.startDate.startsWith(targetPrefix) ||
        p.endDate.startsWith(targetPrefix) ||
        p.endsOnDate.startsWith(targetPrefix)
    )
    .map((p) => {
      const isDhanu = p.type === 'dhanu';
      const startYearLabel = p.startDate.slice(0, 4);
      const endYearLabel = p.endsOnDate.slice(0, 4);
      return {
        id: `kharmas-${p.type}-${p.startDate}`,
        type: p.type,
        startDate: p.startDate,
        endDate: p.endDate,
        endsOnDate: p.endsOnDate,
        days: p.days,
        title: isDhanu
          ? {
              en: `Pausha / Dhanu Kharmas (${startYearLabel}–${endYearLabel})`,
              hi: `पौष / धनु खरमास (${startYearLabel}–${endYearLabel})`,
              sa: `पौष-धनुः-खरमासः (${startYearLabel}–${endYearLabel})`,
            }
          : {
              en: `Chaitra / Meena Kharmas (${year})`,
              hi: `चैत्र / मीन खरमास (${year})`,
              sa: `चैत्र-मीन-खरमासः (${year})`,
            },
        sankrantiLabel: isDhanu
          ? {
              en: 'Dhanu Sankranti to Makar Sankranti',
              hi: 'धनु संक्रांति से मकर संक्रांति तक',
              sa: 'धनुःसङ्क्रान्तेः मकरसङ्क्रान्तिपर्यन्तम्',
            }
          : {
              en: 'Meena Sankranti to Mesha Sankranti',
              hi: 'मीन संक्रांति से मेष संक्रांति तक',
              sa: 'मीनसङ्क्रान्तेः मेषसङ्क्रान्तिपर्यन्तम्',
            },
        description: isDhanu
          ? {
              en: 'Sun transits Dhanu Rashi. Vivah, Upnayan & Griha Pravesh Sanskars are paused until Makar Sankranti; ideal for Gita, Vishnu Sahasranama & charity.',
              hi: 'सूर्य धनु राशि में संचरण करते हैं। मकर संक्रांति तक विवाह, उपनयन व गृह प्रवेश वर्जित; भगवद्गीता, विष्णु सहस्रनाम व दान अत्यंत पुण्यदायी।',
              sa: 'सूर्ये धनुराशिस्थिते विवाह-उपनयन-गृहप्रवेशाः विरमन्ति; गीतापाठ-विष्णुसहस्रनाम-दानादिकं श्रेष्ठम्।',
            }
          : {
              en: 'Sun transits Meena Rashi. Auspicious Sanskar Muhurats resume after Mesha Sankranti (Jur Sital); favorable for Surya Arghya & Devi Sadhana.',
              hi: 'सूर्य मीन राशि में रहते हैं। मेष संक्रांति (जुड़ शीतल) के बाद शुभ संस्कार पुनः आरंभ होते हैं; सूर्य अर्घ्य व जप-तप उत्तम।',
              sa: 'सूर्ये मीनराशिस्थिते मेषसङ्क्रान्त्यनन्तरं माङ्गलिककार्याणि पुनरारभन्ते; सूर्योपासना जपञ्च प्रशस्तम्।',
            },
      };
    });

  kharmasYearCache.set(key, relevant);
  return relevant;
}

/**
 * Generates all Hindu Festivals, Ekadashis, Amavasyas, Solar Sankrantis, and Mithila Vrats
 * dynamically for ANY calendar year (e.g. 2024..2035+).
 */
export function getFestivalsForYear(year, city = CITIES[0]) {
  const key = `${year}-${city.id}`;
  if (festivalYearCache.has(key)) return festivalYearCache.get(key);

  const events = [];
  const seenKeys = new Set();

  const kharmasPeriods = getKharmasPeriodsForYear(year, city);

  // Fixed/Solar Sankrantis & Kharmas Start/End observances for that year
  const makarIso = `${year}-01-14`;
  const makarPanchang = getPanchangForDate(new Date(year, 0, 14), city, 'purnimanta', 'en');
  const makarPanchangHi = getPanchangForDate(new Date(year, 0, 14), city, 'purnimanta', 'hi');
  events.push({
    id: `makar-sankranti-${year}`,
    date: makarIso,
    name: {
      en: 'Makar Sankranti / Til Sankranti (Kharmas Ends)',
      hi: 'मकर संक्रांति / तिल संक्रांति (खरमास समाप्त)',
      sa: 'मकरसङ्क्रान्तिः (खरमास-समाप्तिः उत्तरायणं च)',
    },
    category: 'Sankranti',
    regionTag: 'Bihar',
    mithilaVrat: true,
    isKharmasEvent: true,
    tithi: { en: `${makarPanchang.masa} ${makarPanchang.tithiFull}`, hi: `${makarPanchangHi.masa} ${makarPanchangHi.tithiFull}`, sa: `${makarPanchangHi.masa} ${makarPanchangHi.tithiFull}` },
    description: {
      en: 'Pausha Kharmas concludes today! Auspicious Vivah & Upnayan Muhurats resume alongside Ganga bath, tilkut & Dahi-Chura across Bihar.',
      hi: 'पौष खरमास आज समाप्त होता है! बिहार में गंगा स्नान, तिलकुट व दही-चूड़ा पर्व के साथ शुभ विवाह-उपनयन कार्य पुनः प्रारंभ।',
      sa: 'पौषखरमासस्य समाप्तिः; सूर्यस्य मकरराशिप्रवेशः माङ्गलिककार्य-पुनरारम्भश्च।',
    },
  });

  const jurIso = `${year}-04-14`;
  events.push({
    id: `jur-sital-${year}`,
    date: jurIso,
    name: {
      en: 'Jur Sital / Mesha Sankranti (Chaitra Kharmas Ends)',
      hi: 'जुड़ शीतल / मेष संक्रांति (चैत्र खरमास समाप्त)',
      sa: 'जुड़-शीतलं मेषसङ्क्रान्तिश्च (खरमास-समाप्तिः)',
    },
    category: 'Sankranti',
    regionTag: 'Bihar',
    mithilaVrat: true,
    isKharmasEvent: true,
    tithi: { en: 'Mesha Sankranti (Vaishakha)', hi: 'मेष संक्रांति / वैशाख', sa: 'मेषसङ्क्रान्तिः' },
    description: {
      en: 'Maithil New Year & completion of Chaitra (Meena) Kharmas. Elders bless younger ones with cool morning water & Satuani.',
      hi: 'मैथिल नववर्ष एवं चैत्र (मीन) खरमास की समाप्ति! प्रातः शीतल जल से आशीर्वाद, बड़ी-भात व सत्तू का पारंपरिक पर्व।',
      sa: 'मैथिल-नववर्षः चैत्र-खरमास-समाप्तिश्च; शीतलजलाशीर्वाद-सतुआनीपर्व।',
    },
  });

  // Add Kharmas Begins dates that fall in this calendar year (Meena in March & Dhanu in December)
  const yearPrefix = `${year}-`;
  kharmasPeriods.forEach((kp) => {
    if (!kp.startDate.startsWith(yearPrefix)) return;
    const [sy, sm, sd] = kp.startDate.split('-').map(Number);
    const kpDate = new Date(sy, sm - 1, sd);
    const kpEn = getPanchangForDate(kpDate, city, 'purnimanta', 'en');
    const kpHi = getPanchangForDate(kpDate, city, 'purnimanta', 'hi');
    const kpSa = getPanchangForDate(kpDate, city, 'purnimanta', 'sa');
    const isDhanu = kp.type === 'dhanu';
    events.push({
      id: `kharmas-start-${kp.type}-${kp.startDate}`,
      date: kp.startDate,
      name: isDhanu
        ? {
            en: 'Dhanu Sankranti • Pausha Kharmas (Malmas) Begins',
            hi: 'धनु संक्रांति • पौष खरमास (मलमास) प्रारंभ',
            sa: 'धनुःसङ्क्रान्तिः • पौष-खरमासः आरभ्यते',
          }
        : {
            en: 'Meena Sankranti • Chaitra Kharmas (Malmas) Begins',
            hi: 'मीन संक्रांति • चैत्र खरमास (मलमास) प्रारंभ',
            sa: 'मीनसङ्क्रान्तिः • चैत्र-खरमासः आरभ्यते',
          },
      category: 'Sankranti',
      regionTag: 'Bihar',
      mithilaVrat: true,
      isKharmasEvent: true,
      tithi: {
        en: `${kpEn.masa} ${kpEn.tithiFull}`,
        hi: `${kpHi.masa} ${kpHi.tithiFull}`,
        sa: `${kpSa.masa} ${kpSa.tithiFull}`,
      },
      description: kp.description,
    });
  });

  // Scan all days of the target year for Lunar Festivals, Mithila Vrats & Mauni Amavasya
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  for (let cur = new Date(start); cur <= end; cur.setDate(cur.getDate() + 1)) {
    const iso = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}-${String(cur.getDate()).padStart(2, '0')}`;
    const pEn = getPanchangForDate(cur, city, 'purnimanta', 'en');
    const pHi = getPanchangForDate(cur, city, 'purnimanta', 'hi');
    const pSa = getPanchangForDate(cur, city, 'purnimanta', 'sa');

    // Mauni Amavasya (Magha Krishna Amavasya)
    if (pEn.purnimantaMasaIndex === 10 && pEn.tithiIndex === 29 && !seenKeys.has(`mauni-${year}`)) {
      seenKeys.add(`mauni-${year}`);
      events.push({
        id: `mauni-amavasya-${year}`,
        date: iso,
        name: { en: 'Mauni Amavasya', hi: 'मौनी अमावस्या', sa: 'मौनी अमावस्या' },
        category: 'Amavasya',
        tithi: { en: `${pEn.masa} ${pEn.tithiFull}`, hi: `${pHi.masa} ${pHi.tithiFull}`, sa: `${pSa.masa} ${pSa.tithiFull}` },
        description: {
          en: 'Day of mindful silence, inner stillness, and sacred bathing rituals.',
          hi: 'मौन साधना, आत्मिक शांति और पवित्र स्नान-दान का विशेष दिवस।',
          sa: 'मौनसाधनायाः अन्तर्शान्तेः तीर्थस्नानस्य च विशेषदिनम्।',
        },
      });
    }

    for (const rule of LUNAR_FESTIVAL_RULES) {
      if (pEn.purnimantaMasaIndex === rule.masaIndex && pEn.tithiIndex === rule.tithiIndex) {
        const dedupKey = `${rule.key}-${year}-${pEn.isShukla ? 'S' : 'K'}`;
        if (!seenKeys.has(dedupKey)) {
          seenKeys.add(dedupKey);
          events.push({
            id: `${rule.key}-${year}`,
            date: iso,
            name: rule.name,
            category: rule.category,
            regionTag: rule.regionTag,
            mithilaVrat: rule.mithilaVrat,
            tithi: {
              en: `${pEn.masa} ${pEn.tithiFull}`,
              hi: `${pHi.masa} ${pHi.tithiFull}`,
              sa: `${pSa.masa} ${pSa.tithiFull}`,
            },
            description: rule.description,
          });
        }
      }
    }
  }

  events.sort((a, b) => a.date.localeCompare(b.date));
  festivalYearCache.set(key, events);
  return events;
}

const muhuratYearCache = new Map();

/**
 * Dynamically computes year-wise auspicious Muhurats (Vivah, Upnayan, Griha Pravesh,
 * Mundan, Namakaran, Vahan & Property) for ANY selected year based on Masa, Tithi, and Nakshatra.
 */
export function getMuhuratsForYear(year, city = CITIES[0]) {
  const key = `${year}-${city.id}`;
  if (muhuratYearCache.has(key)) return muhuratYearCache.get(key);

  const results = [];
  const counts = { vivah: 0, upnayan: 0, griha: 0, mundan: 0, namakaran: 0, vahan: 0 };

  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);

  const VIVAH_NAK = new Set([3, 4, 10, 11, 12, 14, 16, 18, 20, 25, 26]); // Rohini, Mrigashira, Uttara Phalguni, Hasta, Swati, Anuradha, Revati...
  const UPNAYAN_NAK = new Set([0, 6, 7, 11, 12, 14, 21, 22, 26]);
  const GRIHA_NAK = new Set([3, 4, 11, 20, 25, 26]);
  const MUNDAN_NAK = new Set([0, 4, 6, 7, 12, 14, 21, 26]);
  const VAHAN_NAK = new Set([0, 3, 6, 7, 12, 14, 21, 26]);

  // Chaturmasya (Ashadha Shukla 11 -> Kartika Shukla 11) roughly masaIndex 3(Shukla>=10)..7(Shukla<=10)
  const isChaturmasya = (p) =>
    (p.purnimantaMasaIndex === 3 && p.isShukla && p.tithiIndex >= 10) ||
    p.purnimantaMasaIndex === 4 ||
    p.purnimantaMasaIndex === 5 ||
    p.purnimantaMasaIndex === 6 ||
    (p.purnimantaMasaIndex === 7 && (!p.isShukla || p.tithiIndex < 10));

  for (let cur = new Date(start); cur <= end; cur.setDate(cur.getDate() + 1)) {
    const iso = `${cur.getFullYear()}-${String(cur.getMonth() + 1).padStart(2, '0')}-${String(cur.getDate()).padStart(2, '0')}`;
    const pEn = getPanchangForDate(cur, city, 'purnimanta', 'en');
    const pHi = getPanchangForDate(cur, city, 'purnimanta', 'hi');
    const pSa = getPanchangForDate(cur, city, 'purnimanta', 'sa');

    const tithiLabel = {
      en: `${pEn.masa} ${pEn.tithiFull}`,
      hi: `${pHi.masa} ${pHi.tithiFull}`,
      sa: `${pSa.masa} ${pSa.tithiFull}`,
    };
    const nakLabel = {
      en: pEn.nakshatra,
      hi: pHi.nakshatra,
      sa: pSa.nakshatra,
    };

    const isAbujhVasant = pEn.purnimantaMasaIndex === 10 && pEn.tithiIndex === 4;
    const isAbujhAkshaya = pEn.purnimantaMasaIndex === 1 && pEn.tithiIndex === 2;
    const goodTithi = pEn.tithiIndex !== 3 && pEn.tithiIndex !== 8 && pEn.tithiIndex !== 13 && pEn.tithiIndex !== 14 && pEn.tithiIndex !== 29 && pEn.tithiIndex !== 18 && pEn.tithiIndex !== 23 && pEn.tithiIndex !== 28;

    // 1. Vivah Muhurat (outside Chaturmasya & Kharmas, auspicious Nakshatra or Abujh)
    if ((isAbujhVasant || isAbujhAkshaya || (!pEn.isKharmas && !isChaturmasya(pEn) && goodTithi && VIVAH_NAK.has(pEn.nakshatraIndex) && pEn.vara.weekday !== 2)) && counts.vivah < 10) {
      // Space out dates by at least 10 days unless Abujh
      const last = results.filter((r) => r.type === 'vivah').pop();
      const gapOk = !last || (new Date(iso) - new Date(last.date)) / 86400000 >= 14;
      if (isAbujhVasant || isAbujhAkshaya || gapOk) {
        counts.vivah += 1;
        results.push({
          id: `vivah-${iso}`,
          type: 'vivah',
          date: iso,
          timeWindow: isAbujhVasant || isAbujhAkshaya ? 'All Day (Abujh Muhurat)' : '07:15 PM – 11:45 PM',
          nakshatra: nakLabel,
          tithi: tithiLabel,
          note: isAbujhVasant
            ? { en: 'Vasant Panchami Abujh Muhurat — auspicious across Mithila & Bihar.', hi: 'वसंत पंचमी स्वयंसिद्ध अबूझ मुहूर्त — मिथिला एवं बिहार में अत्यंत शुभ।', sa: 'वसन्तपञ्चमी स्वयंसिद्धः अबुधमुहूर्तः।' }
            : isAbujhAkshaya
              ? { en: 'Akshaya Tritiya universal Abujh marriage Muhurat.', hi: 'अक्षय तृतीया — विवाह एवं मांगलिक कार्यों का सर्वसिद्ध मुहूर्त।', sa: 'अक्षयतृतीया — सर्वमाङ्गलिकस्वयंसिद्धमुहूर्तः।' }
              : { en: `Auspicious ${pEn.nakshatra} Nakshatra Lagna aligned with Mithila & Kashi Panchang.`, hi: `मिथिला एवं काशी पंचांग के अनुसार ${pHi.nakshatra} नक्षत्र में शुभ विवाह लग्न।`, sa: `मिथिला-काशी-पञ्चाङ्गानुसारं ${pSa.nakshatra}-नक्षत्रे शुभविवाहलग्नम्।` },
        });
      }
    }

    // 2. Upnayan (Janeu) Muhurat (Jan–Jun Uttarayana, Shukla Paksha, good Nakshatra, outside Kharmas)
    if ((isAbujhVasant || (!pEn.isKharmas && !isChaturmasya(pEn) && pEn.isShukla && cur.getMonth() <= 5 && goodTithi && UPNAYAN_NAK.has(pEn.nakshatraIndex) && (pEn.vara.weekday === 1 || pEn.vara.weekday === 3 || pEn.vara.weekday === 4 || pEn.vara.weekday === 5))) && counts.upnayan < 6) {
      const last = results.filter((r) => r.type === 'upnayan').pop();
      const gapOk = !last || (new Date(iso) - new Date(last.date)) / 86400000 >= 18;
      if (isAbujhVasant || gapOk) {
        counts.upnayan += 1;
        results.push({
          id: `upnayan-${iso}`,
          type: 'upnayan',
          date: iso,
          timeWindow: '07:15 AM – 11:55 AM',
          nakshatra: nakLabel,
          tithi: tithiLabel,
          note: {
            en: `Uttarayana Shukla Paksha morning Muhurat in ${pEn.nakshatra} Nakshatra for Yajnopavita (Janeu) Sanskar.`,
            hi: `उत्तरायण शुक्ल पक्ष ${pHi.nakshatra} नक्षत्र में यज्ञोपवीत (जनेऊ) संस्कार का श्रेष्ठ मुहूर्त।`,
            sa: `उत्तरायणे शुक्लपक्षे ${pSa.nakshatra}-नक्षत्रे यज्ञोपवीतसंस्काराय शुभः मुहूर्तः।`,
          },
        });
      }
    }

    // 3. Griha Pravesh Muhurat
    if ((!pEn.isKharmas && !isChaturmasya(pEn) && goodTithi && GRIHA_NAK.has(pEn.nakshatraIndex) && (pEn.vara.weekday === 1 || pEn.vara.weekday === 3 || pEn.vara.weekday === 4 || pEn.vara.weekday === 5)) && counts.griha < 6) {
      const last = results.filter((r) => r.type === 'griha').pop();
      if (!last || (new Date(iso) - new Date(last.date)) / 86400000 >= 28) {
        counts.griha += 1;
        results.push({
          id: `griha-${iso}`,
          type: 'griha',
          date: iso,
          timeWindow: '07:05 AM – 12:15 PM',
          nakshatra: nakLabel,
          tithi: tithiLabel,
          note: {
            en: `Fixed ${pEn.nakshatra} Nakshatra window ideal for Griha Pravesh & Vastu Shanti.`,
            hi: `${pHi.nakshatra} नक्षत्र में नवीन गृह प्रवेश एवं वास्तु शांति के लिए उत्तम मुहूर्त।`,
            sa: `${pSa.nakshatra}-नक्षत्रे गृहप्रवेशाय वास्तुशान्तये च प्रशस्तः।`,
          },
        });
      }
    }

    // 4. Mundan Muhurat
    if ((!pEn.isKharmas && !isChaturmasya(pEn) && goodTithi && MUNDAN_NAK.has(pEn.nakshatraIndex) && (pEn.vara.weekday === 1 || pEn.vara.weekday === 3 || pEn.vara.weekday === 5)) && counts.mundan < 5) {
      const last = results.filter((r) => r.type === 'mundan').pop();
      if (!last || (new Date(iso) - new Date(last.date)) / 86400000 >= 32) {
        counts.mundan += 1;
        results.push({
          id: `mundan-${iso}`,
          type: 'mundan',
          date: iso,
          timeWindow: '07:45 AM – 12:10 PM',
          nakshatra: nakLabel,
          tithi: tithiLabel,
          note: {
            en: `Gentle ${pEn.nakshatra} Nakshatra ideal for child Chudakarma (Mundan) Sanskar.`,
            hi: `${pHi.nakshatra} नक्षत्र में शिशु के चूड़ाकर्म (मुंडन) संस्कार का शुभ समय।`,
            sa: `${pSa.nakshatra}-नक्षत्रे शिशोः चूडाकर्मसंस्काराय उत्तमः मुहूर्तः।`,
          },
        });
      }
    }

    // 5. Namakaran Muhurat
    if ((!pEn.isKharmas && pEn.isShukla && goodTithi && (pEn.nakshatraIndex === 7 || pEn.nakshatraIndex === 21 || pEn.nakshatraIndex === 3 || pEn.nakshatraIndex === 26)) && counts.namakaran < 5) {
      const last = results.filter((r) => r.type === 'namakaran').pop();
      if (!last || (new Date(iso) - new Date(last.date)) / 86400000 >= 40) {
        counts.namakaran += 1;
        results.push({
          id: `namakaran-${iso}`,
          type: 'namakaran',
          date: iso,
          timeWindow: '07:30 AM – 12:00 PM',
          nakshatra: nakLabel,
          tithi: tithiLabel,
          note: {
            en: `Blessed ${pEn.nakshatra} Nakshatra for baby Namakaran & Annaprashan Sanskar.`,
            hi: `${pHi.nakshatra} नक्षत्र में नामकरण एवं अन्नप्राशन संस्कार के लिए अत्यंत शुभ।`,
            sa: `${pSa.nakshatra}-नक्षत्रे नामकरण-अन्नप्राशनसंस्कारयोः शुभः।`,
          },
        });
      }
    }

    // 6. Vahan & Property Purchase Muhurat
    if ((!pEn.isKharmas && goodTithi && VAHAN_NAK.has(pEn.nakshatraIndex) && (pEn.vara.weekday === 1 || pEn.vara.weekday === 3 || pEn.vara.weekday === 4 || pEn.vara.weekday === 5)) && counts.vahan < 6) {
      const last = results.filter((r) => r.type === 'vahan').pop();
      if (!last || (new Date(iso) - new Date(last.date)) / 86400000 >= 45) {
        counts.vahan += 1;
        results.push({
          id: `vahan-${iso}`,
          type: 'vahan',
          date: iso,
          timeWindow: '09:30 AM – 02:15 PM',
          nakshatra: nakLabel,
          tithi: tithiLabel,
          note: {
            en: `${pEn.nakshatra} Nakshatra Yoga — auspicious for vehicle, property, or gold purchase.`,
            hi: `${pHi.nakshatra} नक्षत्र योग — नया वाहन, भूमि, भवन व स्वर्ण क्रय के लिए शुभ।`,
            sa: `${pSa.nakshatra}-योगे वाहन-भूमि-क्रयणाय श्रेष्ठः मुहूर्तः।`,
          },
        });
      }
    }
  }

  results.sort((a, b) => a.date.localeCompare(b.date));
  muhuratYearCache.set(key, results);
  return results;
}

/**
 * Computes "What's Special Today" for any date using:
 * 1) Exact match in annual Festivals & Mithila Vrats
 * 2) Special Siddha Yogas (Ravi Pushya / Guru Pushya)
 * 3) Sacred Tithi observances (Ekadashi, Pradosh, Chaturthi, Purnima, Amavasya, Ashtami, etc.)
 * 4) Daily Vara (Weekday) deity & ritual guidance
 */
export function getDailySpecial(panchang, city = CITIES[0], lang = 'en') {
  const d = panchang.date;
  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const yearEvents = getFestivalsForYear(d.getFullYear(), city);
  const matchingEvents = yearEvents.filter((e) => e.date === iso);

  const weekday = panchang.vara.weekday;
  const tIdx = panchang.tithiIndex;
  const nIdx = panchang.nakshatraIndex;

  // Special Pushya Yogas
  const isRaviPushya = weekday === 0 && nIdx === 7;
  const isGuruPushya = weekday === 4 && nIdx === 7;

  const tithiSpecialMap = {
    3: {
      en: 'Vinayaka Chaturthi — Lord Ganesha worship',
      hi: 'विनायक चतुर्थी — श्री गणेश आराधना',
      sa: 'विनायकचतुर्थी — श्रीगणेशार्चनम्',
    },
    4: {
      en: 'Shukla Panchami — auspicious for learning & arts',
      hi: 'शुक्ल पंचमी — विद्या एवं कला हेतु शुभ दिवस',
      sa: 'शुक्लपञ्चमी — विद्या-कला-शुभदिनम्',
    },
    5: {
      en: 'Skanda / Surya Shashthi — auspicious for Surya Arghya',
      hi: 'षष्ठी तिथि — सूर्य अर्घ्य व कार्तिकेय पूजन',
      sa: 'षष्ठी — सूर्यार्घ्य-स्कन्दपूजनम्',
    },
    7: {
      en: 'Durga Ashtami — Devi Shakti Aradhana',
      hi: 'दुर्गाष्टमी — माँ शक्ति की आराधना',
      sa: 'दुर्गाष्टमी — देवीपूजनम्',
    },
    10: {
      en: 'Shukla Ekadashi Vrat — sacred Vishnu fasting day',
      hi: 'शुक्ल एकादशी व्रत — श्रीहरि विष्णु आराधना',
      sa: 'शुक्ल-एकादशीव्रतम् — श्रीहरिपूजनम्',
    },
    12: {
      en: 'Shukla Pradosh Vrat — evening Shiva worship',
      hi: 'शुक्ल प्रदोष व्रत — सायंकाल भगवान शिव पूजन',
      sa: 'शुक्लप्रदोषव्रतम् — सायं शिवार्चनम्',
    },
    14: {
      en: 'Purnima — Satyanarayan Vrat, Ganga Snan & Chandra Puja',
      hi: 'पूर्णिमा — श्री सत्यनारायण व्रत, स्नान-दान एवं चंद्र पूजा',
      sa: 'पूर्णिमा — सत्यनारायणव्रतं स्नान-दानं च',
    },
    18: {
      en: 'Sankashti Chaturthi — evening Moonrise & Ganesh Puja',
      hi: 'संकष्टी चतुर्थी — श्री गणेश पूजन एवं चंद्रोदय अर्घ्य',
      sa: 'सङ्कष्टीचतुर्थी — गणेश-चन्द्रोदयपूजनम्',
    },
    20: {
      en: 'Krishna Shashthi — Surya Upasana & contemplative stillness',
      hi: 'कृष्ण षष्ठी — प्रातः सूर्य उपासना एवं साधना दिवस',
      sa: 'कृष्णषष्ठी — प्रातः सूर्योपासना',
    },
    22: {
      en: 'Kalashtami — Lord Bhairava & Shakti remembrance',
      hi: 'कालाष्टमी — श्री कालभैरव एवं शक्ति स्मरण',
      sa: 'कालाष्टमी — श्रीकालभैरवस्मरणम्',
    },
    25: {
      en: 'Krishna Ekadashi Vrat — sacred Vishnu fasting day',
      hi: 'कृष्ण एकादशी व्रत — श्रीहरि विष्णु उपासना',
      sa: 'कृष्ण-एकादशीव्रतम् — श्रीहरि-उपासना',
    },
    27: {
      en: 'Krishna Pradosh Vrat — twilight Shiva Abhishek',
      hi: 'कृष्ण प्रदोष व्रत — प्रदोष वेला शिव अभिषेक',
      sa: 'कृष्णप्रदोषव्रतम् — प्रदोषे शिवाभिषेकः',
    },
    28: {
      en: 'Masik Shivaratri — night vigil & Bilva offering to Lord Shiva',
      hi: 'मासिक शिवरात्रि — भगवान शिव को बेलपत्र एवं जलाभिषेक',
      sa: 'मासिकशिवरात्रिः — श्रीशिवार्पणम्',
    },
    29: {
      en: 'Amavasya — Pitru Tarpan, charity & quiet reflection',
      hi: 'अमावस्या — पितृ तर्पण, दान एवं मौन साधना',
      sa: 'अमावस्या — पितृतर्पणं दानं च',
    },
  };

  const varaHighlight = [
    { en: 'Ravivara (Surya Dev Arghya & Aditya Hridayam)', hi: 'रविवार — सूर्य देव को अर्घ्य एवं आदित्यहृदय स्तोत्र', sa: 'रविवासरः — सूर्यार्घ्यं आदित्यहृदयपाठश्च' },
    { en: 'Somavara (Shiva Jalabhishek & Chandra peace)', hi: 'सोमवार — भगवान शिव का जलाभिषेक एवं मानसिक शांति', sa: 'सोमवासरः — शिवाभिषेकः मनःशान्तिश्च' },
    { en: 'Mangalavara (Hanuman Chalisa & strength)', hi: 'मंगलवार — श्री हनुमान चालीसा पाठ एवं साहस', sa: 'मङ्गलवासरः — हनुमत्स्तुतिः' },
    { en: 'Budhavara (Ganesh Vandana & wisdom)', hi: 'बुधवार — श्री गणेश वंदना एवं विद्या-बुद्धि लाभ', sa: 'बुधवासरः — गणेशवन्दनं विद्यालाभश्च' },
    { en: 'Guruvara (Brihaspati / Vishnu & Guru Vandana)', hi: 'गुरुवार — श्री विष्णु सहस्रनाम एवं गुरु वंदना', sa: 'गुरुवासरः — श्रीविष्णु-गुरुवन्दनम्' },
    { en: 'Shukravara (Maa Lakshmi & Devi Aradhana)', hi: 'शुक्रवार — माँ लक्ष्मी एवं देवी आराधना', sa: 'शुक्रवासरः — श्रीमहालक्ष्मीपूजनम्' },
    { en: 'Shanivara (Shani Dev, Peepal & Seva)', hi: 'शनिवार — शनि देव स्मरण, पीपल दीप एवं सेवा', sa: 'शनिवासरः — शनिस्मरणं सेवा च' },
  ][weekday];

  const yogaCallout = isRaviPushya
    ? { en: 'Ravi Pushya Yoga (Rare Auspicious Alignment)', hi: 'रवि पुष्य योग (अत्यंत दुर्लभ व शुभ योग)', sa: 'रविपुष्ययोगः (अत्यन्तं शुभयोगः)' }
    : isGuruPushya
      ? { en: 'Guru Pushya Yoga (Golden Prosperity Alignment)', hi: 'गुरु पुष्य योग (सर्वार्थसिद्धि महायोग)', sa: 'गुरुपुष्ययोगः (सर्वार्थसिद्धिः)' }
      : null;

  const primaryEvent = matchingEvents[0] || null;
  const tithiSpecial = tithiSpecialMap[tIdx] || null;

  let headline;
  let subtext;
  let badgeLabel;
  let isFestival = false;
  let isMithila = false;

  if (primaryEvent) {
    isFestival = true;
    isMithila = Boolean(primaryEvent.mithilaVrat);
    headline = primaryEvent.name[lang] || primaryEvent.name.en;
    subtext = primaryEvent.description[lang] || primaryEvent.description.en;
    badgeLabel = primaryEvent.mithilaVrat
      ? (lang === 'hi' ? 'आज का विशेष मिथिला व्रत' : lang === 'sa' ? 'अद्यतनं मिथिलाव्रतम्' : "Today's Special Mithila Vrat")
      : (lang === 'hi' ? 'आज का विशेष पर्व' : lang === 'sa' ? 'अद्यतनं विशेषपर्व' : "Today's Special Festival");
  } else if (yogaCallout) {
    headline = yogaCallout[lang] || yogaCallout.en;
    const parts = [tithiSpecial ? (tithiSpecial[lang] || tithiSpecial.en) : null, varaHighlight[lang] || varaHighlight.en].filter(Boolean);
    subtext = parts.join(' • ');
    badgeLabel = lang === 'hi' ? 'आज का महायोग' : lang === 'sa' ? 'अद्यतनः महायोगः' : 'Rare Shubh Yoga Today';
  } else if (tithiSpecial) {
    headline = tithiSpecial[lang] || tithiSpecial.en;
    subtext = varaHighlight[lang] || varaHighlight.en;
    badgeLabel = lang === 'hi' ? 'आज का विशेष दिन' : lang === 'sa' ? 'अद्यतनं विशेषदिनम्' : "Today's Special Observance";
  } else {
    headline = varaHighlight[lang] || varaHighlight.en;
    subtext = `${panchang.tithiFull} • ${panchang.nakshatra} ${lang === 'en' ? 'Nakshatra' : lang === 'hi' ? 'नक्षत्र' : 'नक्षत्रम्'}`;
    badgeLabel = lang === 'hi' ? 'आज का पंचांग विशेष' : lang === 'sa' ? 'अद्यतनं विशेषः' : "Today's Daily Significance";
  }

  const kharmasCallout = panchang.isKharmas
    ? panchang.kharmasType === 'dhanu'
      ? {
          en: 'Dhanu Kharmas (Pausha Malmas) • Bhagavata Sadhana & Surya Upasana',
          hi: 'धनु खरमास (पौष मलमास) सक्रिय • भागवत पाठ व दान-पुण्य उत्तम',
          sa: 'धनुःखरमासः (पौषमलमासः) • सूर्योपासना दानञ्च',
        }
      : {
          en: 'Meena Kharmas (Chaitra Malmas) • Surya Arghya & Devi Sadhana',
          hi: 'मीन खरमास (चैत्र मलमास) सक्रिय • सूर्य अर्घ्य व जप-तप उत्तम',
          sa: 'मीनखरमासः (चैत्रमलमासः) • सूर्यार्घ्यं जपञ्च',
        }
    : null;

  return {
    badgeLabel,
    headline,
    subtext,
    yogaCallout: yogaCallout ? (yogaCallout[lang] || yogaCallout.en) : null,
    kharmasCallout: kharmasCallout ? (kharmasCallout[lang] || kharmasCallout.en) : null,
    varaNote: varaHighlight[lang] || varaHighlight.en,
    isFestival,
    isMithila,
    matchingEvents,
  };
}

export const SANKALP_PURPOSES = [
  {
    id: 'daily',
    label: { en: 'Daily Puja & Peace', hi: 'दैनिक पूजा एवं शांति', sa: 'नित्यपूजा शान्त्यर्थं च' },
    sanskrit: 'मम आत्मनः श्रुतिस्मृतिपुराणोक्त फलप्राप्त्यर्थम्',
  },
  {
    id: 'vrat',
    label: { en: 'Ekadashi / Vrat Observance', hi: 'एकादशी / व्रत अनुष्ठान', sa: 'एकादशी-व्रतानुष्ठानम्' },
    sanskrit: 'श्रीपरमेश्वर प्रीत्यर्थं व्रतसाङ्गतासिद्ध्यर्थम्',
  },
  {
    id: 'vivah',
    label: { en: 'Vivah / Upnayan Sanskar', hi: 'विवाह / उपनयन संस्कार', sa: 'विवाह-उपनयन-संस्कारः' },
    sanskrit: 'विवाह-उपनयनादि माङ्गलिकसंस्कारसिद्ध्यर्थम्',
  },
  {
    id: 'griha',
    label: { en: 'Griha Pravesh / New Home', hi: 'गृह प्रवेश / नवीन गृह', sa: 'गृहप्रवेशः मङ्गलकार्यम्' },
    sanskrit: 'नूतनगृहप्रवेश मङ्गलकार्यसिद्ध्यर्थम्',
  },
  {
    id: 'work',
    label: { en: 'New Venture / Career', hi: 'नया कार्य / व्यापार शुभारंभ', sa: 'नूतनकार्य-व्यापारारम्भः' },
    sanskrit: 'शुभकार्य-व्यापार-अभिवृद्ध्यर्थम्',
  },
  {
    id: 'health',
    label: { en: 'Health & Family Harmony', hi: 'स्वास्थ्य एवं पारिवारिक सुख', sa: 'आयुः-आरोग्य-सौख्यम्' },
    sanskrit: 'सकुटुम्बस्य आयुः-आरोग्य-ऐश्वर्य-अभिवृद्ध्यर्थम्',
  },
];

export function buildSankalp({ panchang, city, name, gotra, purposeId, language }) {
  const devoteeName = name.trim() || 'भक्त';
  const devoteeGotra = gotra.trim() || 'कश्यप';
  const purpose = SANKALP_PURPOSES.find((p) => p.id === purposeId) || SANKALP_PURPOSES[0];

  if (language === 'sanskrit') {
    return `ॐ विष्णुर्विष्णुर्विष्णुः। श्रीमद्भगवतो महापुरुषस्य विष्णोराज्ञया प्रवर्तमानस्य अद्य ब्रह्मणोऽह्नि द्वितीयपरार्धे श्रीश्वेतवाराहकल्पे वैवस्वतमन्वन्तरे अष्टाविंशतितमे कलियुगे कलिप्रथमचरणे जम्बूद्वीपे भरतखण्डे आर्यावर्तान्तर्गत ${city.sanskrit}। विक्रम संवत् ${panchang.vikramSamvat}, ${panchang.masaSanskrit}, ${panchang.pakshaSanskrit}, ${panchang.tithiSanskrit}यां शुभतिथौ, ${panchang.vara.sanskrit}, ${panchang.nakshatraSanskrit} नक्षत्रे, ${devoteeGotra} गोत्रोत्पन्नः ${devoteeName} अहं ${purpose.sanskrit} संकल्पमहं करिष्ये॥`;
  }

  if (language === 'transliteration') {
    return `Om Vishnur Vishnur Vishnuh. Adya Sri Bhagavato Mahapurushasya Vishnor-ajnaya pravartamanasya... Jambudvipe Bharata-khande ${city.name} kshetra, Vikram Samvat ${panchang.vikramSamvat}, ${panchang.masa} Masa, ${panchang.paksha}, ${panchang.tithiEn} Tithi, ${panchang.vara.en}, ${panchang.nakshatra} Nakshatra. I, ${name.trim() || 'Bhakta'} of ${gotra.trim() || 'Kashyapa'} Gotra, take this sacred Sankalp for ${purpose.label.en} with gratitude and clarity.`;
  }

  return `In the sacred rhythm of Vikram Samvat ${panchang.vikramSamvat}, during ${panchang.masa} Masa (${panchang.paksha} ${panchang.tithi}), on ${panchang.vara.en} under ${panchang.nakshatra} Nakshatra in ${city.name}, I (${name.trim() || 'Bhakta'}, ${gotra.trim() || 'Kashyapa'} Gotra) dedicate my intention toward ${purpose.label.en.toLowerCase()} with mindfulness, gratitude, and peace.`;
}
