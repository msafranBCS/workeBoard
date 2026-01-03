/**
 * WorkBoard Storage Module
 * Manages all LocalStorage operations for the application
 */

const STORAGE_KEY = 'workboard_data';
const DATA_VERSION = 1;

/**
 * Initialize storage with default structure if it doesn't exist
 */
function initStorage() {
    try {
        const existing = localStorage.getItem(STORAGE_KEY);
        if (!existing) {
            const defaultData = {
                workers: [],
                workRecords: [],
                paymentRecords: [],
                adminHash: null,
                version: DATA_VERSION
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
        }
        return true;
    } catch (error) {
        console.error('Storage initialization error:', error);
        return false;
    }
}

/**
 * Get all data from storage
 */
function getAllData() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) {
            initStorage();
            return getAllData();
        }
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading storage:', error);
        return {
            workers: [],
            workRecords: [],
            paymentRecords: [],
            adminHash: null,
            version: DATA_VERSION
        };
    }
}

/**
 * Save data to storage
 */
function saveData(data) {
    try {
        data.version = DATA_VERSION;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving to storage:', error);
        if (error.name === 'QuotaExceededError') {
            alert('Storage quota exceeded. Please clear some data.');
        }
        return false;
    }
}

/**
 * Clear all data (useful for testing or reset)
 */
function clearAllData() {
    try {
        localStorage.removeItem(STORAGE_KEY);
        initStorage();
        return true;
    } catch (error) {
        console.error('Error clearing storage:', error);
        return false;
    }
}

// Initialize storage on load
if (typeof window !== 'undefined') {
    initStorage();
}

