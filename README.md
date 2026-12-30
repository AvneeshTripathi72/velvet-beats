# Track Lib

A bare React Native (`0.89.1`) music player app powered by `react-native-track-player`.

## Features

- **All Songs Playlist**: Vertical `FlatList` showing all tracks with artwork thumbnails, titles, artists, and albums.
- **Now Playing Screen**: Tap any track to open the full player with large artwork, song info, seek slider, and play/pause/skip controls.
- **Back Navigation**: Dedicated Back button plus Android hardware/gesture `BackHandler` support.
- **50 Indian Songs**: Preloaded with 50 unique tracks sourced from the public **iTunes Search API** (30-second audio previews and `600×600` album cover artwork) across Arijit Singh, A. R. Rahman, Shreya Ghoshal, Pritam, and Atif Aslam.
- **Vector Icons**: `MaterialCommunityIcons` via `react-native-vector-icons`.
- **Android CI/CD**: GitHub Actions workflow (`.github/workflows/android-apk.yml`) automatically builds and uploads `app-debug.apk` on every push.

## Project Structure

```text
src/
├── App.tsx                         # Initializes TrackPlayer and renders MusicPlayer
├── constants.ts                    # Playlist metadata (tracks, artwork, URLs)
├── musicPlayerServices.js          # setupPlayer, addTrack, and playbackService
├── assets/
│   ├── audio/                      # track1.wav – track10.wav
│   └── artwork/                    # track1.png – track10.png
└── components/
    ├── ControlCenter.tsx           # Previous / Play-Pause / Next controls
    ├── SongInfo.tsx                # Active track title, artist, album
    ├── SongSlider.jsx              # Seek slider and timestamps
    └── Screens/
        └── MusicPlayer.tsx         # All Songs list & Now Playing screen
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run on Android

```bash
npx react-native run-android
```

### 3. Run on iOS

```bash
npx react-native run-ios
```

### 4. Type-check

```bash
npx tsc --noEmit
```

## Using Your Own Music & Artwork

Replace the files in `src/assets/audio/` and `src/assets/artwork/`, then update the entries in `src/constants.ts`.

## CI/CD (GitHub Actions)

Every push to `main` or `master` (or manual trigger via **Actions → Build Android APK → Run workflow**) builds `android/app/build/outputs/apk/debug/app-debug.apk` and uploads it as the **`TrackLib-debug-apk`** artifact.

## Notes on React Native 0.89 & New Architecture

`react-native-track-player@4.1.2` requires two Android patches for New Architecture compatibility:
- `MusicModule.kt`: `@ReactMethod` functions must use block bodies (`Unit`) instead of expression bodies (`Job`), and `originalItem` needs a null-safe fallback (`?: Bundle()`).
- `MusicService.kt`: Use `(application as? ReactApplication)?.reactHost?.currentReactContext` instead of `reactNativeHost`.
