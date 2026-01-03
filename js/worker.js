/**
 * WorkBoard Worker Management Module
 * Handles CRUD operations for workers
 */

/**
 * Add a new worker
 */
function addWorker(id, name, jobRole) {
    if (!id || !name || !jobRole) {
        return { success: false, message: 'All fields are required' };
    }

    const data = getAllData();
    
    // Check if worker ID already exists
    if (data.workers.some(w => w.id === id)) {
        return { success: false, message: 'Worker ID already exists' };
    }

    const worker = {
        id: id.trim(),
        name: name.trim(),
        jobRole: jobRole.trim(),
        createdAt: new Date().toISOString()
    };

    data.workers.push(worker);
    
    if (saveData(data)) {
        return { success: true, message: 'Worker added successfully', worker };
    } else {
        return { success: false, message: 'Failed to save worker' };
    }
}

/**
 * Get all workers
 */
function getAllWorkers() {
    const data = getAllData();
    return data.workers.sort((a, b) => {
        // Sort by name alphabetically
        return a.name.localeCompare(b.name);
    });
}

/**
 * Get worker by ID
 */
function getWorker(id) {
    const data = getAllData();
    return data.workers.find(w => w.id === id);
}

/**
 * Update worker details
 */
function updateWorker(id, updates) {
    const data = getAllData();
    const index = data.workers.findIndex(w => w.id === id);
    
    if (index === -1) {
        return { success: false, message: 'Worker not found' };
    }

    // Don't allow ID change if it conflicts
    if (updates.id && updates.id !== id) {
        if (data.workers.some(w => w.id === updates.id)) {
            return { success: false, message: 'Worker ID already exists' };
        }
    }

    data.workers[index] = {
        ...data.workers[index],
        ...updates,
        id: updates.id || data.workers[index].id
    };

    // Update worker ID in related records if ID changed
    if (updates.id && updates.id !== id) {
        data.workRecords.forEach(record => {
            if (record.workerId === id) {
                record.workerId = updates.id;
            }
        });
        data.paymentRecords.forEach(record => {
            if (record.workerId === id) {
                record.workerId = updates.id;
            }
        });
    }

    if (saveData(data)) {
        return { success: true, message: 'Worker updated successfully' };
    } else {
        return { success: false, message: 'Failed to update worker' };
    }
}

/**
 * Delete worker (cascade delete related records)
 */
function deleteWorker(id) {
    const data = getAllData();
    const index = data.workers.findIndex(w => w.id === id);
    
    if (index === -1) {
        return { success: false, message: 'Worker not found' };
    }

    // Remove worker
    data.workers.splice(index, 1);

    // Cascade delete work records
    data.workRecords = data.workRecords.filter(record => record.workerId !== id);

    // Cascade delete payment records
    data.paymentRecords = data.paymentRecords.filter(record => record.workerId !== id);

    if (saveData(data)) {
        return { success: true, message: 'Worker and all related records deleted successfully' };
    } else {
        return { success: false, message: 'Failed to delete worker' };
    }
}

