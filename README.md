# AngularMyProject

This Angular application is part of an interview demo project that includes:

- Dashboard screen with metrics and HTTP data display
- Items screen with create/delete operations
- Products screen with list rendering and filtering
- Orders screen with detail navigation
- Users screen using route resolver
- Analytics screen with metric cards
- Settings screen with two-way form binding and save functionality
- Notifications screen to mark items as read
- Search screen with API-backed query support
- Reports screen with static report listings
- Help screen documenting implemented Angular concepts

## Run the UI

```bash
cd Angular/AngularMyProject
npm install
npm start
```

If port `4200` is busy, the dev server will prompt to use another port.

## Architecture

- Standalone components
- Router and routes
- HTTP client with API key interceptor
- Guard for settings route
- Resolver for user data
- Forms and data binding
- Service-based API access

## API backend

This app calls the backend at `http://localhost:5289/api`.
The API requires the header:

```http
x-api-key: super-secret-demo-key
```

## Notes

If the backend is not running, some screens may fail to load data.
Start the API in the `Apiangular/Apiangular` folder before using the UI.
