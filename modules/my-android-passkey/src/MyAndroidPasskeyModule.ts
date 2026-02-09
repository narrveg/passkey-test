import { NativeModule, requireNativeModule } from 'expo';

import { MyAndroidPasskeyModuleEvents } from './MyAndroidPasskey.types';

declare class MyAndroidPasskeyModule extends NativeModule<MyAndroidPasskeyModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<MyAndroidPasskeyModule>('MyAndroidPasskey');
