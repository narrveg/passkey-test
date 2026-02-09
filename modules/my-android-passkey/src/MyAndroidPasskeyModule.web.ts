import { registerWebModule, NativeModule } from 'expo';

import { ChangeEventPayload } from './MyAndroidPasskey.types';

type MyAndroidPasskeyModuleEvents = {
  onChange: (params: ChangeEventPayload) => void;
}

class MyAndroidPasskeyModule extends NativeModule<MyAndroidPasskeyModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
};

export default registerWebModule(MyAndroidPasskeyModule, 'MyAndroidPasskeyModule');
