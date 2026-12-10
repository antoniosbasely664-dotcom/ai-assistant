const CODES = {
  0: 'سماء صافية', 1: 'غالبًا صافي', 2: 'غائم جزئيًا', 3: 'غائم',
  45: 'ضباب', 48: 'ضباب كثيف', 51: 'رذاذ خفيف', 53: 'رذاذ', 55: 'رذاذ كثيف',
  61: 'مطر خفيف', 63: 'مطر', 65: 'مطر غزير', 71: 'ثلج خفيف', 73: 'ثلج', 75: 'ثلج كثيف',
  80: 'زخات مطر', 81: 'زخات مطر قوية', 82: 'زخات عنيفة', 95: 'عاصفة رعدية'
};

export async function weather(city) {
  const g = await (
    await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ar`
    )
  ).json();
  const place = g.results?.[0];
  if (!place) return `ما لقيت مدينة باسم "${city}".`;
  const w = await (
    await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
        `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`
    )
  ).json();
  const c = w.current;
  return [
    `🌦️ ${place.name}${place.country ? '، ' + place.country : ''}`,
    `الحالة: ${CODES[c.weather_code] ?? 'غير معروفة'}`,
    `الحرارة: ${c.temperature_2m}°م`,
    `الرطوبة: ${c.relative_humidity_2m}%`,
    `الرياح: ${c.wind_speed_10m} كم/س`
  ].join('\n');
}
