# Domain-restricted Google login (React Native + Web)

## Setup
1. `npm install`, then `cp .env.example .env`.
2. In Firebase: create a project, enable Authentication > Google, create a Firestore database, and add a Web app. Copy its config into `.env`.
3. Paste `firestore.rules` into Firestore > Rules and publish.
4. Web: `npx expo start --web`
5. Android: add an Android app in Firebase with package `com.example.domainauth` and your debug SHA-1. Set the Web client ID in `.env`, then run `npx expo run:android`.
6. iOS (needs macOS): add an iOS app with bundle ID `com.example.domainauth`. Set the iOS client ID and reversed client ID (`IOS_URL_SCHEME`), then run `npx expo run:ios`.

Native Google Sign-In does not run in Expo Go; use the commands above.

## Deploy (Netlify)
Import the GitHub repo, add the `.env` values as environment variables, and deploy. Then add the Netlify domain in Firebase > Authentication > Settings > Authorized domains.

## Authentication flow
Login with Google > Firebase verifies the Google credential > the app checks the email domain > allowed users are saved to `users/{uid}` and see the dashboard; others are signed out with an error. The Firebase SDK stores and refreshes tokens.

## How domain restriction works
- **App:** `src/domain.js` requires a verified email whose domain is exactly the allowed one.
- **Database:** `firestore.rules` repeats the check on the server, so editing client code does not grant data access. A blocked user can still get a Firebase Auth record; preventing that needs a blocking function.
- **Routes:** `Stack.Protected` keeps signed-out users off `/dashboard`.

To change the domain, edit both `.env` and `firestore.rules`.

## Roles
New users get `user`. To make an admin, change `role` to `admin` in the Firestore console. Admins see up to 20 users.

## Structure
`app/` screens and route guards, `src/` auth, Firebase and UI.
