# Product Management App

A mobile application built with React Native, Expo, and NativeWind that allows users to manage a list of products with names, prices, and images.

## Features

- Add up to 5 products
- Upload product images
- View product list
- Remove products
- Form validation
- Responsive UI with NativeWind
- Cross-platform (iOS & Android)

## Prerequisites

- Node.js (v16 or newer)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app (for testing on physical devices)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Yiponline
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run the app**
   - Press `a` for Android emulator
   - Press `i` for iOS simulator (macOS only)
   - Scan the QR code with Expo Go (Android & iOS)

## Project Structure

- `/app` - Main application code with file-based routing
- `/components` - Reusable React components
- `/contexts` - React context providers
- `/types` - TypeScript type definitions
- `/assets` - Static assets (images, fonts, etc.)

## Technologies Used

- React Native
- Expo
- NativeWind (Tailwind CSS for React Native)
- TypeScript
- React Navigation
- Expo Image Picker

## Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
