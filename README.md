# CIS 657 Hello World — Spring 2026

A Hello World demonstration app for React Native with Expo, written in TypeScript. It showcases component composition, `useState` hooks, user input, and dynamic content updates.

## Project Initialization

This project was created using the following commands:

```bash
# 1. Create the Expo project with the TypeScript blank template
npx create-expo-app@latest cis657-s26-hello-world --template blank-typescript

# 2. Navigate into the project directory
cd cis657-s26-hello-world

# 3. Install React Native Elements UI library and its required dependencies
npm install @rneui/themed @rneui/base react-native-safe-area-context react-native-vector-icons --legacy-peer-deps
```

> **Note:** The `--legacy-peer-deps` flag is needed because `@rneui` has a transitive peer dependency on `react-test-renderer@19.2.4`, which requires `react@^19.2.4` exactly, while the project ships with `react@19.2.0`.

## Running the App

```bash
npx expo start
```

Then press:
- `i` to open in the iOS Simulator
- `a` to open in an Android Emulator
- `w` to open in the web browser
- Scan the QR code with the **Expo Go** app on your physical device

## Project Structure

```
cis657-s26-hello-world/
├── App.tsx              # Root component
├── components/
│   └── Greeter.tsx      # Reusable interactive greeter component
├── assets/              # App icons and splash screen
├── app.json             # Expo configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies and scripts
```

## What This App Demonstrates

- **TypeScript** — props and state typed with interfaces
- **Component composition** — `App` renders two `Greeter` instances
- **`useState` hook** — managing local component state
- **User input** — `TextInput` bound to state
- **Event handling** — button press updates the greeting message
- **React Native Elements (`@rneui/themed`)** — styled `Button` component
- **Expo** — cross-platform build tooling for iOS, Android, and web

## Key Versions

| Package | Version |
|---|---|
| Expo | ~55.0.8 |
| React Native | 0.83.2 |
| React | 19.2.0 |
| TypeScript | ~5.9.2 |
| @rneui/themed | ^5.0.0 |
