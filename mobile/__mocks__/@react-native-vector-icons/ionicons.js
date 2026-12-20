const React = require('react');
const { Text } = require('react-native');

function Ionicons(props) {
  return React.createElement(Text, { accessibilityLabel: props.name }, props.name);
}

module.exports = Ionicons;
module.exports.default = Ionicons;
