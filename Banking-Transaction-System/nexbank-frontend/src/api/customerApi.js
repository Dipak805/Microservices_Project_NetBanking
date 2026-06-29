import api from './axiosInstance';

// POST /api/customers — Create Customer
// Request:  { firstName, lastName, email, phone, address, city, state, pincode }
// Response: { customerId, firstName, lastName, fullName, email, phone, address, city, state, pincode, status, accounts[], createdAt, updatedAt }
export const createCustomer = (data) => api.post('/api/customers', data);

// GET /api/customers — Get All Customers
// Response: [ CustomerResponse, ... ]
export const getAllCustomers = () => api.get('/api/customers');

// GET /api/customers/{id} — Get Customer by ID
// Response: CustomerResponse (with accounts[])
export const getCustomerById = (id) => api.get(`/api/customers/${id}`);

// GET /api/customers/search?name= — Search by Name
// Response: [ CustomerResponse, ... ]
export const searchCustomers = (name) => api.get('/api/customers/search', { params: { name } });

// PUT /api/customers/{id} — Update Customer
export const updateCustomer = (id, data) => api.put(`/api/customers/${id}`, data);

// DELETE /api/customers/{id} — Delete (soft delete: status → INACTIVE)
export const deleteCustomer = (id) => api.delete(`/api/customers/${id}`);

// POST /api/customers/accounts — Create Bank Account
// Request:  { customerId, accountType: "SAVINGS"|"CURRENT", initialDeposit }
// Response: { accountId, accountNumber: "BANK202606281234", accountType, balance, status, customerId, customerName, createdAt }
export const createAccount = (data) => api.post('/api/customers/accounts', data);

// GET /api/customers/accounts/{accountNumber} — Get Account by Number
export const getAccountByNumber = (accNo) => api.get(`/api/customers/accounts/${accNo}`);

// GET /api/customers/{id}/accounts — Get Accounts by Customer
export const getCustomerAccounts = (customerId) => api.get(`/api/customers/${customerId}/accounts`);
