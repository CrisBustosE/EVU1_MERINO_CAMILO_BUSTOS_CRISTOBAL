import path from 'node:path';

export const APP_PACKAGE = 'com.anonymous.todoapp';
export const UDID = process.env.E2E_UDID ?? 'emulator-5554';
export const DEVICE_NAME = process.env.E2E_DEVICE_NAME ?? 'Pixel_8';
export const APK =
  process.env.E2E_APK ??
  path.resolve(__dirname, '../android/app/build/outputs/apk/release/app-release.apk');
// El driver de Appium se instala dentro de e2e/ (no en ~/.appium).
export const APPIUM_HOME = path.resolve(__dirname, '.appium');
