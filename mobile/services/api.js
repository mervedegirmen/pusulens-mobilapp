
const API_BASE_URL = 'http://172.29.2.1:8080';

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

export async function getFavorites(accessToken) {
  const response = await fetch(`${API_BASE_URL}/api/favorites`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Favoriler alınamadı: ${response.status}`);
  }

  return response.json();
}

export async function deleteFavorite(id, accessToken) {
  const response = await fetch(`${API_BASE_URL}/api/favorites/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Favori silinemedi: ${response.status}`);
  }
}

export async function addFavorite(place, accessToken) {
  const response = await fetch(`${API_BASE_URL}/api/favorites`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      placeId: String(place.placeId),
      name: place.name,
      address: place.address,
      latitude: place.latitude,
      longitude: place.longitude,
      categories: place.categories ?? [],
    }),
  });

  if (!response.ok) {
    throw new Error(`Favori eklenemedi: ${response.status}`);
  }

  return response.json();
}

export async function saveRoute(name, route, accessToken) {
  const response = await fetch(`${API_BASE_URL}/api/saved-routes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ name, route }),
  });

  if (!response.ok) {
    throw new Error(`Rota kaydedilemedi: ${response.status}`);
  }

  return response.json();
}

export async function getSavedRoutes(accessToken) {
  const response = await fetch(`${API_BASE_URL}/api/saved-routes`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Kayıtlı rotalar alınamadı: ${response.status}`);
  }

  return response.json();
}

export async function deleteSavedRoute(id, accessToken) {
  const response = await fetch(`${API_BASE_URL}/api/saved-routes/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Rota silinemedi: ${response.status}`);
  }
}