
const API_URL = process.env.RICK_AND_MORTY_API_URL;

export const getAllCharacters = async () => {
  const response = await fetch(`${API_URL}/character`);
  if (!response.ok) throw new Error(`Error: ${response.status}`);
  return await response.json();
};


export const getCharacterById = async (id: number) => {
  const response = await fetch(`${API_URL}/character/${id}`);

  if (!response.ok) {
    throw new Error(`Personaje no encontrado: ${response.status}`);
  }

  return await response.json();

};

export const getAllEpisodes = async () => {
  const response = await fetch(`${API_URL}/episode`);

  if (!response.ok) {
    throw new Error(`Error al contactar RickAndMortyAPI: ${response.status}`);
  }

  return await response.json();
};


export const getAllLocations = async () => {
  const response = await fetch(`${API_URL}/location`);

  if (!response.ok) {
    throw new Error(`Error al contactar RickAndMortyAPI: ${response.status}`);
  }

  return await response.json();
};


// export const getAllSeasons = async () => {
//   const response = await fetch(`${THE_OFFICE_API_URL}/seasons`);

//   if (!response.ok) {
//     throw new Error(`Error al contactar TheOfficeAPI: ${response.status}`);
//   }

//   const data = await response.json();
//   return data;
// };



