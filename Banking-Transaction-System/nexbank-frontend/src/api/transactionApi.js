import api from './axiosInstance';

// POST /api/transactions/deposit
// Request:  { accountNumber, amount, description }
// Response: { transactionId, transactionType, status, amount, balanceAfterTransaction, fromAccountNumber, toAccountNumber, description, message, transactionDate }
export const deposit = (data) => api.post('/api/transactions/deposit', data);

// POST /api/transactions/withdraw
// Request:  { accountNumber, amount, description }
export const withdraw = (data) => api.post('/api/transactions/withdraw', data);

// POST /api/transactions/transfer
// Request:  { fromAccountNumber, toAccountNumber, amount, description }
export const transfer = (data) => api.post('/api/transactions/transfer', data);

// GET /api/transactions — All transactions
export const getAllTransactions = () => api.get('/api/transactions');

// GET /api/transactions/{transactionId}
export const getTransactionById = (id) => api.get(`/api/transactions/${id}`);

// GET /api/transactions/account/{accountNumber}
export const getTransactionsByAccount = (accNo) => api.get(`/api/transactions/account/${accNo}`);

// GET /api/transactions/customer/{customerId}
export const getTransactionsByCustomer = (custId) => api.get(`/api/transactions/customer/${custId}`);
