// Android / iOS: React Native has no browser localStorage, so expo-sqlite provides one
// backed by a small on-device database. It is synchronous, so saved settings (like the
// app language) are ready on the very first render, with no flicker.
import 'expo-sqlite/localStorage/install';

export const appStorage: Storage | undefined = globalThis.localStorage;
