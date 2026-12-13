import type { Options } from '@wdio/types';
import { APK, APP_PACKAGE, APPIUM_HOME, DEVICE_NAME, UDID } from './config';

// Lo hereda el servidor Appium que levanta @wdio/appium-service.
process.env.APPIUM_HOME = APPIUM_HOME;

export const config: Options.Testrunner & { capabilities: WebdriverIO.Capabilities[] } = {
  runner: 'local',
  specs: ['./specs/**/*.e2e.ts'],
  maxInstances: 1,
  logLevel: 'warn',
  outputDir: './logs',
  waitforTimeout: 15000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 1,
  services: ['appium'],
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: { ui: 'bdd', timeout: 90000 },
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': DEVICE_NAME,
      'appium:udid': UDID,
      'appium:app': APK,
      'appium:appPackage': APP_PACKAGE,
      'appium:autoGrantPermissions': false,
      'appium:newCommandTimeout': 240,
    },
  ],
};
