/**
 * WorkBoard Payment Record Management Module
 * Handles payment record CRUD operations
 */

/**
 * Add a payment record
 */
function addPayment(workerId, date, amount, paymentType, note) {
    if (!workerId || !date || amount === undefined || amount === null || !paymentType) {
        return { success: false, message: 'Worker, date, amount, and payment type are required' };
    }

    if (amount <= 0) {
        return { success: false, message: 'Payment amount must be greater than 0' };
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

    const paymentRecord = {
        id: generateId(),
        workerId: workerId,
        date: isoDate,
        amount: parseFloat(amount),
        paymentType: paymentType.trim(),
        note: (note || '').trim(),
        createdAt: new Date().toISOString()
    };

    data.paymentRecords.push(paymentRecord);
    
    if (saveData(data)) {
        return { success: true, message: 'Payment record added successfully', paymentRecord };
    } else {
        return { success: false, message: 'Failed to save payment record' };
    }
}

/**
 * Get payment records by worker ID
 */
function getPaymentsByWorker(workerId) {
    const data = getAllData();
    return data.paymentRecords
        .filter(record => record.workerId === workerId)
        .sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date descending
}

/**
 * Get all payment records
 */
function getAllPayments() {
    const data = getAllData();
    return data.paymentRecords.sort((a, b) => new Date(b.date) - new Date(a.date));
}

/**
 * Update payment record
 */
function updatePayment(id, updates) {
    const data = getAllData();
    const index = data.paymentRecords.findIndex(r => r.id === id);
    
    if (index === -1) {
        return { success: false, message: 'Payment record not found' };
    }

    // Convert date if needed
    if (updates.date && updates.date.includes('/')) {
        const parts = updates.date.split('/');
        if (parts.length === 3) {
            updates.date = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
        }
    }

    if (updates.amount !== undefined && updates.amount <= 0) {
        return { success: false, message: 'Payment amount must be greater than 0' };
    }

    data.paymentRecords[index] = {
        ...data.paymentRecords[index],
        ...updates,
        amount: updates.amount !== undefined ? parseFloat(updates.amount) : data.paymentRecords[index].amount
    };

    if (saveData(data)) {
        return { success: true, message: 'Payment record updated successfully' };
    } else {
        return { success: false, message: 'Failed to update payment record' };
    }
}

/**
 * Delete payment record
 */
function deletePayment(id) {
    const data = getAllData();
    const index = data.paymentRecords.findIndex(r => r.id === id);
    
    if (index === -1) {
        return { success: false, message: 'Payment record not found' };
    }

    data.paymentRecords.splice(index, 1);

    if (saveData(data)) {
        return { success: true, message: 'Payment record deleted successfully' };
    } else {
        return { success: false, message: 'Failed to delete payment record' };
    }
}

/**
 * Calculate total paid for a worker
 */
function calculateTotalPaid(workerId) {
    const records = getPaymentsByWorker(workerId);
    return records.reduce((total, record) => total + (record.amount || 0), 0);
}

/**
 * Generate unique ID
 */
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

