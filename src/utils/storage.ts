/* ==========================================================================
   Storage Utilities
   ============================================================================ */

/**
 * Check if localStorage is available
 */
export function isLocalStorageAvailable(): boolean {
  try {
    const test = '__storage_test__';
    window.localStorage.setItem(test, test);
    window.localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if sessionStorage is available
 */
export function isSessionStorageAvailable(): boolean {
  try {
    const test = '__storage_test__';
    window.sessionStorage.setItem(test, test);
    window.sessionStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get localStorage size in bytes
 */
export function getLocalStorageSize(): number {
  let total = 0;
  for (const key in window.localStorage) {
    if (window.localStorage.hasOwnProperty(key)) {
      total += window.localStorage[key].length + key.length;
    }
  }
  return total;
}

/**
 * Get localStorage usage percentage (approximate 5MB limit)
 */
export function getLocalStorageUsage(): number {
  const size = getLocalStorageSize();
  const limit = 5 * 1024 * 1024; // 5MB approximate
  return (size / limit) * 100;
}

/**
 * Clear all localStorage except specified keys
 */
export function clearLocalStorageExcept(keysToKeep: string[]): void {
  const keys = Object.keys(window.localStorage);
  for (const key of keys) {
    if (!keysToKeep.includes(key)) {
      window.localStorage.removeItem(key);
    }
  }
}

/**
 * Get all localStorage keys with prefix
 */
export function getLocalStorageKeys(prefix: string): string[] {
  const keys: string[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith(prefix)) {
      keys.push(key);
    }
  }
  return keys;
}

/**
 * Remove all localStorage keys with prefix
 */
export function removeLocalStorageKeys(prefix: string): void {
  const keys = getLocalStorageKeys(prefix);
  for (const key of keys) {
    window.localStorage.removeItem(key);
  }
}

/**
 * Copy localStorage data to another prefix (for migration)
 */
export function migrateLocalStoragePrefix(oldPrefix: string, newPrefix: string): void {
  const keys = getLocalStorageKeys(oldPrefix);
  for (const key of keys) {
    const value = window.localStorage.getItem(key);
    if (value) {
      const newKey = key.replace(oldPrefix, newPrefix);
      window.localStorage.setItem(newKey, value);
    }
  }
}

/**
 * Backup localStorage to JSON string
 */
export function backupLocalStorage(prefix?: string): string {
  const data: Record<string, string> = {};
  const keys = prefix ? getLocalStorageKeys(prefix) : Object.keys(window.localStorage);
  
  for (const key of keys) {
    const value = window.localStorage.getItem(key);
    if (value) {
      data[key] = value;
    }
  }
  
  return JSON.stringify(data, null, 2);
}

/**
 * Restore localStorage from JSON string
 */
export function restoreLocalStorage(backup: string, clearExisting = false): void {
  try {
    const data = JSON.parse(backup);
    if (clearExisting) {
      window.localStorage.clear();
    }
    for (const [key, value] of Object.entries(data)) {
      window.localStorage.setItem(key, value);
    }
  } catch (error) {
    console.error('Failed to restore localStorage:', error);
    throw error;
  }
}

/**
 * Compress localStorage data using LZ-string (if available)
 */
export function compressLocalStorage(data: string): string {
  try {
    // Simple compression - in real app, use lz-string library
    return btoa(data);
  } catch {
    return data;
  }
}

/**
 * Decompress localStorage data
 */
export function decompressLocalStorage(data: string): string {
  try {
    return atob(data);
  } catch {
    return data;
  }
}

/**
 * Storage event listener for cross-tab sync
 */
export function onStorageChange(
  callback: (key: string, newValue: string | null, oldValue: string | null) => void
): () => void {
  const handler = (event: StorageEvent) => {
    callback(event.key || '', event.newValue, event.oldValue);
  };

  window.addEventListener('storage', handler);
  return () => window.removeEventListener('storage', handler);
}

/**
 * Watch specific key for changes
 */
export function watchStorageKey(
  key: string,
  callback: (newValue: string | null, oldValue: string | null) => void
): () => void {
  return onStorageChange((changedKey, newValue, oldValue) => {
    if (changedKey === key) {
      callback(newValue, oldValue);
    }
  });
}

/**
 * IndexedDB wrapper for larger data
 */
export class IndexedDBStorage {
  private dbName: string;
  private version: number;
  private db: IDBDatabase | null = null;

  constructor(dbName = 'psyren-db', version = 1) {
    this.dbName = dbName;
    this.version = version;
  }

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };
      
      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        // Create object stores as needed
        if (!db.objectStoreNames.contains('data')) {
          db.createObjectStore('data', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('blobs')) {
          db.createObjectStore('blobs', { keyPath: 'id' });
        }
      };
    });
  }

  async set<T>(storeName: string, key: string, value: T): Promise<void> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put({ id: key, value, updatedAt: Date.now() });
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async get<T>(storeName: string, key: string): Promise<T | undefined> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(key);
      
      request.onsuccess = () => resolve(request.result?.value);
      request.onerror = () => reject(request.error);
    });
  }

  async delete(storeName: string, key: string): Promise<void> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(key);
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getAll<T>(storeName: string): Promise<T[]> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();
      
      request.onsuccess = () => resolve(request.result.map(r => r.value));
      request.onerror = () => reject(request.error);
    });
  }

  async clear(storeName: string): Promise<void> {
    if (!this.db) await this.init();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.clear();
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
}

// Export singleton instance
export const indexedDBStorage = new IndexedDBStorage();