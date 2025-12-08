export function addToFavorites(anime) {
  // Validate that anime object exists and has an id
  if (!anime || !anime.id) {
    console.error('Invalid anime object: must have an id property');
    return false;
  }

  const existingFavorites = getFavorites();

  const isDuplicate = existingFavorites.some(favorite => favorite.id === anime.id);
  
  if (isDuplicate) {
    console.log(`Anime with id ${anime.id} is already in favorites`);
    return false;
  }

  const updatedFavorites = [...existingFavorites, anime];

  // Save updated favorites back to LocalStorage
  try {
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    // Dispatch custom event to notify components of changes
    window.dispatchEvent(new CustomEvent('favoritesUpdated'));
    return true;
  } catch (error) {
    console.error('Error saving to LocalStorage:', error);
    return false;
  }
}

export function removeFromFavorites(id) {
  if (id === undefined || id === null) {
    console.error('Invalid id: must provide an id to remove');
    return false;
  }

  const existingFavorites = getFavorites();
  const updatedFavorites = existingFavorites.filter(favorite => favorite.id !== id);

  if (updatedFavorites.length === existingFavorites.length) {
    console.log(`Anime with id ${id} not found in favorites`);
    return false;
  }

  // Save updated favorites back to LocalStorage
  try {
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    // Dispatch custom event to notify components of changes
    window.dispatchEvent(new CustomEvent('favoritesUpdated'));
    return true;
  } catch (error) {
    console.error('Error saving to LocalStorage:', error);
    return false;
  }
}

export function getFavorites() {
  try {
    const favoritesString = localStorage.getItem('favorites');

    if (!favoritesString) {
      return [];
    }

    const favorites = JSON.parse(favoritesString);

    return Array.isArray(favorites) ? favorites : [];
  } catch (error) {
    console.error('Error reading from LocalStorage:', error);
    return [];
  }
}

