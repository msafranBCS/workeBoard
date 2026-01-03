/**
 * WorkBoard Authentication Module
 * Manages admin authentication and session
 */

const ADMIN_USERNAME = 'admin';
const DEFAULT_PASSWORD = 'admin123';
const SESSION_KEY = 'admin_session';

/**
 * Simple hash function for password (SHA-256 via Web Crypto API)
 */
async function hashPassword(password) {
    try {
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return hashHex;
    } catch (error) {
        // Fallback to simple hash if crypto API fails
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return Math.abs(hash).toString(16);
    }
}

/**
 * Initialize authentication - set default admin if not exists
 */
async function initAuth() {
    const data = getAllData();
    if (!data.adminHash) {
        const defaultHash = await hashPassword(DEFAULT_PASSWORD);
        data.adminHash = defaultHash;
        saveData(data);
    }
}

/**
 * Login function
 */
async function login(username, password) {
    if (username !== ADMIN_USERNAME) {
        return { success: false, message: 'Invalid username or password' };
    }

    await initAuth();
    const data = getAllData();
    const passwordHash = await hashPassword(password);

    if (passwordHash === data.adminHash) {
        // Set session
        sessionStorage.setItem(SESSION_KEY, 'authenticated');
        sessionStorage.setItem('admin_username', username);
        return { success: true, message: 'Login successful' };
    } else {
        return { success: false, message: 'Invalid username or password' };
    }
}

/**
 * Logout function
 */
function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem('admin_username');
    window.location.href = 'login.html';
}

/**
 * Check if user is authenticated
 */
function isAuthenticated() {
    return sessionStorage.getItem(SESSION_KEY) === 'authenticated';
}

/**
 * Require authentication - redirect to login if not authenticated
 */
function requireAuth() {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Initialize auth on load
if (typeof window !== 'undefined') {
    initAuth();
}

