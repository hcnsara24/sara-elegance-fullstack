# Sara Elegance Mobile App

**Student name:** <HOCINE sara>
**Module:** WAMD, ENSTA, TD-TP 5: Mobile Application

## Description
React Native (Expo) mobile app for the Sara Elegance e-commerce store, reusing the backend from TD-TP 3/4. Two roles: **customer** (browse, cart, favorites) and **administrator** (also manages products: add, edit, delete).

## Download the app (Android APK)
📱 **[Download APK](https://expo.dev/accounts/sarahcn/projects/sara-elegance-mobile/builds/43e72ded-6dc7-4bc7-a0fe-384d923fa86a)**

Install by opening the link on an Android phone and allowing "install from unknown sources" when prompted.

## Technologies
React Native, Expo, React Navigation, Redux Toolkit, Axios, AsyncStorage, Expo Image Picker

## Screens
Splash, Sign In, Register, Home (with image/product carousels), Shop, Product Detail, Cart, Favorites, Profile (edit name, profile picture, dark/light mode, language, send feedback)

## Roles
- **Customer:** browse products, view details, add to cart/favorites
- **Administrator:** everything above, plus add/edit/delete products (reuses the role field added to the backend User model in TD-TP 3)

## Backend
Reuses `sara-elegance-fullstack/backend` (Node.js/Express/MongoDB), deployed on Render at `https://sara-elegance-fullstack.onrender.com`.

## Run locally (development)
```bash
npm install
npx expo start
```
Scan the QR code with the Expo Go app.

## Build the APK yourself
```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

