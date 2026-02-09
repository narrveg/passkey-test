import { requireNativeView } from 'expo';
import * as React from 'react';

import { MyAndroidPasskeyViewProps } from './MyAndroidPasskey.types';

const NativeView: React.ComponentType<MyAndroidPasskeyViewProps> =
  requireNativeView('MyAndroidPasskey');

export default function MyAndroidPasskeyView(props: MyAndroidPasskeyViewProps) {
  return <NativeView {...props} />;
}
