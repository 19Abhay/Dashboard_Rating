# TODO List for Fixing Fetching Data Errors and Other Issues

## Backend Fixes
- [ ] Fix stats keys in backend/controllers/adminController.js (totalUsers -> users, etc.)
- [ ] Add route for getMyStoreRatings in backend/routes/ownerRoutes.js
- [ ] Ensure store email validation in backend/middlewares/validation.js

## Frontend Fixes
- [ ] Add ownerAPI.getMyStoreRatings in react-frontend/src/services/api.js
- [ ] Fix role value in react-frontend/src/components/AdminDashboard.js if needed
- [ ] Verify and fix data handling in react-frontend/src/components/AdminDashboard.js (store email, rating calculation)
- [ ] Verify data fetching in react-frontend/src/components/OwnerDashboard.js
- [ ] Verify data fetching in react-frontend/src/components/UserDashboard.js

## Testing and Verification
- [ ] Test all API endpoints for data fetching
- [ ] Verify no errors in dashboards and operations
- [ ] Check console for any fetch errors
