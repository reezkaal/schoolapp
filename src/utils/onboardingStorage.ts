import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = '@aplikasipaud/has_seen_onboarding';

export async function getHasSeenOnboarding(): Promise<boolean> {
  try {
    const val = await AsyncStorage.getItem(ONBOARDING_KEY);
    return val === 'true';
  } catch {
    return false;
  }
}

export async function setHasSeenOnboarding(): Promise<void> {
  try {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
  } catch {
    // Abaikan error storage non-kritis agar alur masuk tetap berjalan
  }
}
