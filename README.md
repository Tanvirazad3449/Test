# Pokédex App (React Native)

Built for **justDice (appLike Group Hamburg)** with **React Native** (v0.80) and **React Navigation**, implementing a small Pokédex-style app using the [PokéAPI v2](https://pokeapi.co/).

The app is structured using a **feature folder architecture** with a shared UI components folder, and follows clean architecture principles where possible.

## 📱 Features Implemented

### 1. Screens
- **Pokémon List Screen** (with pagination)
  - Fetches and displays Pokémon names and small images from `/pokemon` endpoint.
  - Tapping an item navigates to its detail view.
- **Random Pokémon Screen**
  - Fetches and displays details for a random Pokémon.
  - Button to fetch another random Pokémon.
- **Pokémon Detail Screen**
  - Shows detailed info for the Pokémon selected from the list.

### 2. Navigation
- **Bottom Tab Navigation** for List and Random screens.
- **Native Stack Navigation** for Detail screen with a back button.

### 3. Shared Components
- Reusable UI primitives (`Screen`, `Card`, `Text`, `Button`, `Spacer`, `Loader`, `ErrorView`, `RemoteImage`).
- Shared Pokémon-specific components (`PokemonCard`, `PokemonAvatar`).

### 4. API
- Uses Fetch API to query PokéAPI v2.
- Separate data, domain, and UI layers for Pokémon feature.

## Running the Project on Android

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the app on Android**
   ```bash
   npx react-native run android
   ```
