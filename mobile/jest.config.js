module.exports = {
  preset: 'react-native',
  setupFiles: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '\\.css$': '<rootDir>/__mocks__/styleMock.js',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|@reduxjs/toolkit|react-redux|immer|reselect|nativewind|react-native-css-interop|react-native-reanimated|react-native-worklets|react-native-screens|react-native-safe-area-context|@react-native-vector-icons)/)',
  ],
};
