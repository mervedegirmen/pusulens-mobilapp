
const API_BASE_URL = 'http://172.29.3.6:8080';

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