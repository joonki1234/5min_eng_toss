import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: '10min-eng',
  permissions: [],
  navigationBar: {
    withBackButton: false,
    withHomeButton: false,
    withTitle: true,
    theme: 'light',
  },
  webView: {
    pullToRefreshEnabled: false,
  },
  webBundleDir: 'dist',
});
