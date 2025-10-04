// Mock data
export const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', address: '123 Main St', role: 'user', password: 'password' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', address: '456 Elm St', role: 'owner', password: 'password' },
  { id: 3, name: 'Admin User', email: 'admin@example.com', address: '789 Oak St', role: 'admin', password: 'password' },
];

export const stores = [
  { id: 1, name: 'Store A', address: '100 Store Rd', ownerId: 2 },
  { id: 2, name: 'Store B', address: '200 Store Ave', ownerId: 2 },
];

export const ratings = [
  { id: 1, userId: 1, storeId: 1, rating: 5 },
  { id: 2, userId: 1, storeId: 2, rating: 4 },
];
