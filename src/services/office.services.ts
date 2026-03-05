
const THE_OFFICE_API_URL = process.env.OFFICE_API_URL;

export const getAllCharacters = async () => {
  const response = await fetch(`${THE_OFFICE_API_URL}/characters`);

  if (!response.ok) {
    throw new Error(`Error al contactar TheOfficeAPI: ${response.status}`);
  }

  const data = await response.json();
  return data;
};

export const getCharacterById = async (id: string) => {
  const response = await fetch(`${THE_OFFICE_API_URL}/characters/${id}`);

  if (!response.ok) {
    throw new Error(`Personaje no encontrado: ${response.status}`);
  }

  const data = await response.json();
  return data;
};

export const getRandomQuote = async () => {
  const response = await fetch(`${THE_OFFICE_API_URL}/quotes/random`);

  if (!response.ok) {
    throw new Error(`Error al obtener quote: ${response.status}`);
  }

  const data = await response.json();
  return data;
};