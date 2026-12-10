
const API_BASE_URL = 'http://172.29.3.226:8080';

export async function getCities() {
  const response = await fetch(`${API_BASE_URL}/api/cities`);

  if (!response.ok) {
    throw new Error(`Şehirler alınamadı. Hata: ${response.status}`);
  }

  return response.json();
}

export async function getPlaces() {
  const response = await fetch(`${API_BASE_URL}/api/places`);

  if (!response.ok) {
    throw new Error(`Gezilecek yerler alınamadı. Hata: ${response.status}`);
  }

  return response.json();
}

export async function getNearbyPlaces(
  latitude,
  longitude,
  radius = 1500,
  interests = []
) {
  const params = new URLSearchParams({
    lat: String(latitude),
    lon: String(longitude),
    radius: String(radius),
  });

  if (interests.length > 0) {
    params.append('interests', interests.join(','));
  }

  const response = await fetch(
    `${API_BASE_URL}/api/places/nearby?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error(`Yakındaki yerler alınamadı. Hata: ${response.status}`);
  }

  return response.json();
}

export async function generateRoute(latitude, longitude, durationMinutes, interests) {
  const response = await fetch(`${API_BASE_URL}/api/routes/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      latitude,
      longitude,
      durationMinutes,
      interests,
    }),
  });

  if (!response.ok) {
    throw new Error(`Rota oluşturulamadı: ${response.status}`);
  }

  return response.json();
}

export async function registerUser(name, email, password) {
  const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password }),
  });

  if (!response.ok) {
    throw new Error(`Kayıt başarısız: ${response.status}`);
  }

  return response.json();
}

export async function loginUser(email, password) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error(`Giriş başarısız: ${response.status}`);
  }

  return response.json();
}