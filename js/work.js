/**
 * WorkBoard Work Record Management Module
 * Handles work record CRUD operations
 */

/**
 * Add a work record
 */
function addWorkRecord(workerId, date, workType, earnedAmount) {
    if (!workerId || !date || !workType || earnedAmount === undefined || earnedAmount === null) {
        return { success: false, message: 'All fields are required' };
    }

    if (earnedAmount < 0) {
        return { success: false, message: 'Earned amount cannot be negative' };
    }

    const data = getAllData();
    
    // Validate worker exists
    if (!data.workers.some(w => w.id === workerId)) {
        return { success: false, message: 'Worker not found' };
    }

    // Convert date to ISO format (YYYY-MM-DD)
    let isoDate = date;
    if (date.includes('/')) {
        // Convert DD/MM/YYYY to YYYY-MM-DD
        const parts = date.split('/');
        if (parts.length === 3) {
            isoDate = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
        }
    }

    const workRecord = {
        id: generateId(),
        workerId: workerId,
        date: isoDate,
        workType: workType.trim(),
        earnedAmount: parseFloat(earnedAmount),
        createdAt: new Date().toISOString()
    };

    data.workRecords.push(workRecord);
    
    if (saveData(data)) {
        return { success: true, message: 'Work record added successfully', workRecord };
    } else {
        return { success: false, message: 'Failed to save work record' };
    }
}

/**
 * Get work records by worker ID
 */
function getWorkRecordsByWorker(workerId) {
    const data = getAllData();
    return data.workRecords
        .filter(record => record.workerId === workerId)
        .sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date descending
}

/**
 * Get all work records
 */
function getAllWorkRecords() {
    const data = getAllData();
    return data.workRecords.sort((a, b) => new Date(b.date) - new Date(a.date));
}

/**
 * Update work record
 */
function updateWorkRecord(id, updates) {
    const data = getAllData();
    const index = data.workRecords.findIndex(r => r.id === id);
    
    if (index === -1) {
        return { success: false, message: 'Work record not found' };
    }

    // Convert date if needed
    if (updates.date && updates.date.includes('/')) {
        const parts = updates.date.split('/');
        if (parts.length === 3) {
            updates.date = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
        }
    }

    if (updates.earnedAmount !== undefined && updates.earnedAmount < 0) {
        return { success: false, message: 'Earned amount cannot be negative' };
    }

    data.workRecords[index] = {
        ...data.workRecords[index],
        ...updates,
        earnedAmount: updates.earnedAmount !== undefined ? parseFloat(updates.earnedAmount) : data.workRecords[index].earnedAmount
    };

    if (saveData(data)) {
        return { success: true, message: 'Work record updated successfully' };
    } else {
        return { success: false, message: 'Failed to update work record' };
    }
}

/**
 * Delete work record
 */
function deleteWorkRecord(id) {
    const data = getAllData();
    const index = data.workRecords.findIndex(r => r.id === id);
    
    if (index === -1) {
        return { success: false, message: 'Work record not found' };
    }

    data.workRecords.splice(index, 1);

    if (saveData(data)) {
        return { success: true, message: 'Work record deleted successfully' };
    } else {
        return { success: false, message: 'Failed to delete work record' };
    }
}

/**
 * Calculate total earned for a worker
 */
function calculateTotalEarned(workerId) {
    const records = getWorkRecordsByWorker(workerId);
    return records.reduce((total, record) => total + (record.earnedAmount || 0), 0);
}

/**
 * Generate unique ID
 */
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

