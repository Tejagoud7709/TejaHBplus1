export default {
  expo: {
    name: 'Domain Auth', slug: 'domain-auth', scheme: 'domainauth',
    ios: { bundleIdentifier: 'com.example.domainauth' },
    android: { package: 'com.example.domainauth' },
    web: { bundler: 'metro', output: 'single' },
    plugins: ['expo-router', ['@react-native-google-signin/google-signin', {
      iosUrlScheme: process.env.IOS_URL_SCHEME || 'com.googleusercontent.apps.replace-me',
    }]],
  },
};
