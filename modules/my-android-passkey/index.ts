// // Reexport the native module. On web, it will be resolved to MyAndroidPasskeyModule.web.ts
// // and on native platforms to MyAndroidPasskeyModule.ts
// export { default } from './src/MyAndroidPasskeyModule';
// export { default as MyAndroidPasskeyView } from './src/MyAndroidPasskeyView';
// export * from  './src/MyAndroidPasskey.types';


import MyAndroidPasskeyModule from './src/MyAndroidPasskeyModule';

export async function createPasskey(requestJson: string): Promise<string> {
    return await MyAndroidPasskeyModule.register(requestJson);
}

export async function getPasskey(requestJson: string): Promise<string> {
    return await MyAndroidPasskeyModule.login(requestJson);
}