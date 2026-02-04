# Payslip List App

A modern React Native application to view, search, sort, and preview payslips. Built with **Expo** and **Redux Toolkit**.

## 🚀 Tech Stack & Design Choices

- **Expo (SDK 54)**: Chosen for its robust development ecosystem and simplified native module management, allowing for fast iteration.
- **Expo Router**: Implements file-based routing, making navigation intuitive and easy to scale.
- **Redux Toolkit**: Manages global state for payslips. RTK was chosen to reduce boilerplate and provide a predictable state container.
- **Luxon**: Used for precise date formatting and manipulation across different locales.
- **React Native WebView**: Integrated with Google Docs Viewer to provide a reliable PDF preview without needing specialized PDF libraries on the device.
- **Expo File System & Sharing**: Enables downloading PDF files to the device's cache and triggering native share sheets.
- **Jest & React Native Testing Library**: Ensures reliability through unit and integration testing.

## � Folder Structure

```text
.
├── app/                  # Main application screens (Expo Router)
│   ├── payslips/         # Payslip list and detail screens
│   ├── _layout.tsx       # Root layout configuration
├── assets/               # Local images, fonts, and static files
├── components/           # Shared UI components
│   ├── search-bar.tsx    # Reusable SearchBar component
│   ├── sort-modal.tsx    # Sorting modal component
│   └── themed-text.tsx   # Custom themed typography
├── constants/            # Global theme, colors, and font settings
├── hooks/                # Custom React hooks (theming, state, etc.)
├── store/                # Redux state management (slices and hooks)
├── ui/                   # Decoupled style files for screens
├── utils/                # Helper functions and test utilities
└── annotations.md        # Project roadmap and future tasks
```

## �🛠 Prerequisites

Before running the project, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (LTS)
- npm or yarn
- [Expo Go](https://expo.dev/go) app (for mobile testing) OR a configured [iOS/Android environment](https://docs.expo.dev/workflow/ios-android/) for development builds.

## 🏃 How to Run

1. **Clone and Install Dependencies**:

   ```bash
   git clone <repository-url>
   cd paysliplist
   npm install
   ```

2. **Start the Development Server**:

   ```bash
   npx expo start
   ```

3. **Run on specific platforms**:
   - **iOS**: Press `i` in the terminal or run `npm run ios`
   - **Android**: Press `a` in the terminal or run `npm run android`
   - **Web**: Run `npm run web`

4. **Run Tests**:
   ```bash
   npm run test
   ```

## ⚠️ Known Limitations & Future Improvements

- **Offline Preview**: The current PDF preview depends on the Google Docs Viewer (requires internet). **Future improvement**: Implement a native PDF renderer for offline support. Also it's only possible to view PDF files, it needs to be modified to be able to preview images as well.
- **Data Persistence**: Payslip data is currently reset on app reload. **Future improvement**: Integrate `redux-persist` or a local database like SQLite to save data offline.
- **Filter Improvement**: when coupled with a external database, it would be good to add debounce for the search bar, and also improve the filter modal UI/UX for future options.
- **API Integration**: The app uses mock data. **Future improvement**: Connect to a real backend using React-Query for live data hauling and error handling.
- **UX Polish**: Add skeleton loaders during PDF loading and a progress indicator for file downloads.
- **Accessibility**: While using semantic components, a full WCAG audit and implementation of ARIA labels would improve inclusivity.
