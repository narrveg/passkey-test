import * as React from 'react';

import { MyAndroidPasskeyViewProps } from './MyAndroidPasskey.types';

export default function MyAndroidPasskeyView(props: MyAndroidPasskeyViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
