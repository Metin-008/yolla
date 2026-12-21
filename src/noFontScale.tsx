// Telefonun "yazı ölçüsü" ayarı tətbiqin yazılarını böyütməsin: ölçülər skrinşotlara görə dəqiq verilib.
import { createElement } from 'react';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const RN = require('react-native');

const lock = (name: 'Text' | 'TextInput') => {
  const Orig = RN[name];
  const Wrapped = (props: Record<string, unknown>) => createElement(Orig, { ...props, allowFontScaling: false });
  Wrapped.displayName = name;
  Object.defineProperty(RN, name, { configurable: true, enumerable: true, get: () => Wrapped });
};

lock('Text');
lock('TextInput');
