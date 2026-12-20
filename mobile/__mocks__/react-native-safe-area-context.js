const React = require('react');
const { View } = require('react-native');

const INITIAL_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, right: 0, bottom: 0, left: 0 },
};

const SafeAreaFrameContext = React.createContext(INITIAL_METRICS.frame);
const SafeAreaInsetsContext = React.createContext(INITIAL_METRICS.insets);

function SafeAreaProvider({ children }) {
  return React.createElement(
    SafeAreaFrameContext.Provider,
    { value: INITIAL_METRICS.frame },
    React.createElement(
      SafeAreaInsetsContext.Provider,
      { value: INITIAL_METRICS.insets },
      React.createElement(View, null, children),
    ),
  );
}

function SafeAreaView({ children, ...props }) {
  return React.createElement(View, props, children);
}

module.exports = {
  SafeAreaProvider,
  SafeAreaView,
  SafeAreaFrameContext,
  SafeAreaInsetsContext,
  initialWindowMetrics: INITIAL_METRICS,
  useSafeAreaInsets: () => INITIAL_METRICS.insets,
  useSafeAreaFrame: () => INITIAL_METRICS.frame,
};
