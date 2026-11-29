/**
 * Live Weather & Meteorological Sunrise/Sunset service
 * powered by Open-Meteo Forecast API (5-minute in-memory cache).
 */

const CACHE_TTL_MS = 5 * 60 * 1000;
const weatherCache = new Map();

export function getWeatherCondition(code, isDay = 1) {
  if (code === 0) {
    return {
      icon: isDay ? 'sun' : 'moon',
      label: { en: isDay ? 'Clear Sky' : 'Clear Night', hi: isDay ? 'साफ़ आसमान' : 'स्वच्छ रात्रि', sa: 'निर्मलम् आकाशम्' },
    };
  }
  if (code === 1 || code === 2) {
    return {
      icon: 'partly',
      label: { en: 'Partly Cloudy', hi: 'आंशिक बादल', sa: 'अल्पमेघाः' },
    };
  }
  if (code === 3) {
    return {
      icon: 'cloud',
      label: { en: 'Overcast', hi: 'घने बादल', sa: 'मेघाच्छन्नम्' },
    };
  }
  if (code === 45 || code === 48) {
    return {
      icon: 'fog',
      label: { en: 'Fog / Mist', hi: 'कोहरा / धुंध', sa: 'नीहारः / धूमिका' },
    };
  }
  if (code >= 51 && code <= 57) {
    return {
      icon: 'drizzle',
      label: { en: 'Light Drizzle', hi: 'हल्की बूंदाबांदी', sa: 'मन्दवृष्टिः' },
    };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return {
      icon: 'rain',
      label: { en: 'Rain', hi: 'वर्षा', sa: 'वृष्टिः' },
    };
  }
  if (code >= 71 && code <= 77) {
    return {
      icon: 'snow',
      label: { en: 'Snow', hi: 'हिमपात', sa: 'हिमपातः' },
    };
  }
  if (code >= 95) {
    return {
      icon: 'storm',
      label: { en: 'Thunderstorm', hi: 'आंधी-तूफान', sa: 'मेघगर्जनम्' },
    };
  }
  return {
    icon: 'partly',
    label: { en: 'Fair', hi: 'सुहावना मौसम', sa: 'प्रसन्नवायुः' },
  };
}

function parseIsoMinutes(isoStr) {
  if (!isoStr || typeof isoStr !== 'string' || !isoStr.includes('T')) return null;
  const timePart = isoStr.split('T')[1];
  const [hh, mm] = timePart.split(':').map(Number);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return null;
  return hh * 60 + mm;
}

function formatIsoTime12h(isoStr) {
  const mins = parseIsoMinutes(isoStr);
  if (mins == null) return null;
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`;
}

export async function fetchLiveWeather(lat, lon, dateIso, forceRefresh = false) {
  const key = `${Number(lat).toFixed(3)},${Number(lon).toFixed(3)},${dateIso || 'today'}`;
  const cached = weatherCache.get(key);
  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.data;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7500);

  try {
    const dateParam = dateIso ? `&start_date=${dateIso}&end_date=${dateIso}` : '&forecast_days=1';
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=sunrise,sunset,daylight_duration,temperature_2m_max,temperature_2m_min,uv_index_max&timezone=auto${dateParam}`;

    const weatherRes = await fetch(weatherUrl, { signal: controller.signal });
    if (!weatherRes.ok) {
      throw new Error(`Weather HTTP ${weatherRes.status}`);
    }

    const weatherJson = await weatherRes.json();
    const cur = weatherJson.current || {};
    const daily = weatherJson.daily || {};

    const sunriseIso = Array.isArray(daily.sunrise) ? daily.sunrise[0] : null;
    const sunsetIso = Array.isArray(daily.sunset) ? daily.sunset[0] : null;

    const result = {
      temp: cur.temperature_2m != null ? Math.round(cur.temperature_2m) : null,
      feelsLike: cur.apparent_temperature != null ? Math.round(cur.apparent_temperature) : null,
      humidity: cur.relative_humidity_2m != null ? Math.round(cur.relative_humidity_2m) : null,
      windKmh: cur.wind_speed_10m != null ? Math.round(cur.wind_speed_10m) : null,
      isDay: cur.is_day ?? 1,
      weatherCode: cur.weather_code ?? 0,
      highTemp: Array.isArray(daily.temperature_2m_max) && daily.temperature_2m_max[0] != null ? Math.round(daily.temperature_2m_max[0]) : null,
      lowTemp: Array.isArray(daily.temperature_2m_min) && daily.temperature_2m_min[0] != null ? Math.round(daily.temperature_2m_min[0]) : null,
      uvMax: Array.isArray(daily.uv_index_max) && daily.uv_index_max[0] != null ? Number(daily.uv_index_max[0].toFixed(1)) : null,
      sunriseStr: formatIsoTime12h(sunriseIso),
      sunsetStr: formatIsoTime12h(sunsetIso),
      sunriseMins: parseIsoMinutes(sunriseIso),
      sunsetMins: parseIsoMinutes(sunsetIso),
      daylightMins: Array.isArray(daily.daylight_duration) && daily.daylight_duration[0] != null ? Math.round(daily.daylight_duration[0] / 60) : null,
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    weatherCache.set(key, { fetchedAt: Date.now(), data: result });
    return result;
  } finally {
    clearTimeout(timer);
  }
}
