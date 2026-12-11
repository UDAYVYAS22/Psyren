/* ==========================================================================
   Export Utilities
   ============================================================================ */

import { saveAs } from 'file-saver';
import type { ExportData } from '../types';

/**
 * Export data as JSON file
 */
export function exportAsJSON(data: any, filename = 'psyren-export.json'): void {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  saveAs(blob, filename);
}

/**
 * Export data as CSV file
 */
export function exportAsCSV(data: any[], filename = 'psyren-export.csv'): void {
  if (!data.length) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        if (value === null || value === undefined) return '';
        if (typeof value === 'object') return JSON.stringify(value);
        if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
  saveAs(blob, filename);
}

/**
 * Export data as Excel (CSV with .xlsx extension)
 */
export function exportAsExcel(data: any[], filename = 'psyren-export.xlsx'): void {
  exportAsCSV(data, filename);
}

/**
 * Generate complete export data
 */
export function generateExportData(
  profile: any,
  foodLogs: any[],
  waterLogs: any[],
  workoutSessions: any[],
  weightLogs: any[],
  sleepLogs: any[],
  moodLogs: any[],
  medicines: any[],
  medicineLogs: any[],
  spendEntries: any[],
  badges: any[],
  settings: any
): ExportData {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    profile,
    foodLogs,
    waterLogs,
    workoutSessions,
    weightLogs,
    sleepLogs,
    moodLogs,
    medicines,
    medicineLogs,
    spendEntries,
    badges,
    settings,
  };
}

/**
 * Export all app data
 */
export function exportAllData(getStores: () => {
  profile: any;
  food: any;
  water: any;
  workout: any;
  progress: any;
  sleep: any;
  mood: any;
  medicine: any;
  wellnessWallet: any;
  settings: any;
}): void {
  const stores = getStores();
  
  const exportData = generateExportData(
    stores.profile.profile,
    stores.food.logs,
    stores.water.logs,
    stores.workout.sessions,
    stores.progress.weightLogs,
    stores.sleep.logs,
    stores.mood.logs,
    stores.medicine.medicines,
    stores.medicine.logs,
    stores.wellnessWallet.entries,
    stores.progress.badges,
    stores.settings.settings
  );

  const date = new Date().toISOString().split('T')[0];
  exportAsJSON(exportData, `psyren-backup-${date}.json`);
}

/**
 * Export specific data type
 */
export function exportDataType(
  type: 'food' | 'water' | 'workout' | 'weight' | 'sleep' | 'mood' | 'medicines' | 'spending',
  getStore: () => any
): void {
  const store = getStore();
  let data: any[] = [];
  let filename = '';

  switch (type) {
    case 'food':
      data = store.logs;
      filename = 'psyren-food-logs';
      break;
    case 'water':
      data = store.logs;
      filename = 'psyren-water-logs';
      break;
    case 'workout':
      data = store.sessions;
      filename = 'psyren-workout-sessions';
      break;
    case 'weight':
      data = store.weightLogs;
      filename = 'psyren-weight-logs';
      break;
    case 'sleep':
      data = store.logs;
      filename = 'psyren-sleep-logs';
      break;
    case 'mood':
      data = store.logs;
      filename = 'psyren-mood-logs';
      break;
    case 'medicines':
      data = store.medicines;
      filename = 'psyren-medicines';
      break;
    case 'spending':
      data = store.entries;
      filename = 'psyren-spending';
      break;
  }

  if (data.length > 0) {
    const date = new Date().toISOString().split('T')[0];
    exportAsCSV(data, `${filename}-${date}.csv`);
  }
}

/**
 * Import data from JSON file
 */
export function importFromJSON(file: File): Promise<any> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const result = event.target?.result;
        if (typeof result === 'string') {
          const data = JSON.parse(result);
          resolve(data);
        } else {
          reject(new Error('Invalid file format'));
        }
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

/**
 * Import data from CSV file
 */
export function importFromCSV(file: File): Promise<any[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const result = event.target?.result;
        if (typeof result === 'string') {
          const lines = result.trim().split('\n');
          if (lines.length < 2) {
            resolve([]);
            return;
          }
          
          const headers = lines[0].split(',').map(h => h.trim());
          const data = lines.slice(1).map(line => {
            const values = parseCSVLine(line);
            const obj: any = {};
            headers.forEach((header, index) => {
              obj[header] = values[index] || '';
            });
            return obj;
          });
          resolve(data);
        } else {
          reject(new Error('Invalid file format'));
        }
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

/**
 * Parse CSV line handling quoted values
 */
function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current);
  return result;
}

/**
 * Print data (for debugging)
 */
export function printData(data: any, title = 'Data'): void {
  console.group(title);
  console.log(data);
  console.groupEnd();
}

/**
 * Copy to clipboard as JSON
 */
export async function copyAsJSON(data: any): Promise<boolean> {
  try {
    const json = JSON.stringify(data, null, 2);
    await navigator.clipboard.writeText(json);
    return true;
  } catch {
    return false;
  }
}

/**
 * Copy to clipboard as CSV
 */
export async function copyAsCSV(data: any[]): Promise<boolean> {
  if (!data.length) return false;
  
  try {
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => {
          const value = row[header];
          if (value === null || value === undefined) return '';
          if (typeof value === 'object') return JSON.stringify(value);
          if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value;
        }).join(',')
      )
    ].join('\n');
    
    await navigator.clipboard.writeText(csvContent);
    return true;
  } catch {
    return false;
  }
}