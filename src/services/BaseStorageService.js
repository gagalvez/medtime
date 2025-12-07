class BaseStorageService {
  constructor(storageKey) {
    this.storageKey = storageKey;
    this.storage = localStorage;
  }

  getAll() {
    try {
      const data = this.storage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      // Error silencioso - retornar array vacío
      return [];
    }
  }

  getById(id) {
    const items = this.getAll();
    return items.find((item) => item.id === id);
  }

  create(data) {
    const items = this.getAll();
    // Generar ID único combinando timestamp y random
    const uniqueId = Date.now() + Math.floor(Math.random() * 1000);
    const newItem = {
      id: uniqueId,
      ...data,
      createdAt: new Date().toISOString(),
    };

    items.push(newItem);
    this.save(items);
    return newItem;
  }

  update(id, updates) {
    const items = this.getAll();
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Item with id ${id} not found in ${this.storageKey}`);
    }

    items[index] = {
      ...items[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.save(items);
    return items[index];
  }

  delete(id) {
    const items = this.getAll();
    const filtered = items.filter((item) => item.id !== id);

    if (filtered.length === items.length) {
      throw new Error(`Item with id ${id} not found in ${this.storageKey}`);
    }

    this.save(filtered);
    return true;
  }

  filter(predicate) {
    const items = this.getAll();
    return items.filter(predicate);
  }

  find(predicate) {
    const items = this.getAll();
    return items.find(predicate);
  }

  save(data) {
    try {
      this.storage.setItem(this.storageKey, JSON.stringify(data));
      return true;
    } catch (error) {
      // Manejo de errores específicos de localStorage
      if (error.name === 'QuotaExceededError') {
        throw new Error('Almacenamiento lleno. Por favor libera espacio eliminando datos antiguos.');
      } else if (error.name === 'SecurityError') {
        throw new Error('Acceso a almacenamiento bloqueado. Verifica la configuración de tu navegador.');
      }
      throw new Error(`Error al guardar datos: ${error.message}`);
    }
  }

  clear() {
    this.storage.removeItem(this.storageKey);
    return true;
  }
}

export default BaseStorageService;
