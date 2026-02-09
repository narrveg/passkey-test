package expo.modules.myandroidpasskey

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.Promise
import androidx.credentials.CredentialManager
import androidx.credentials.CreatePublicKeyCredentialRequest
import androidx.credentials.GetPublicKeyCredentialOption
import androidx.credentials.GetCredentialRequest
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class MyAndroidPasskeyModule : Module() {
  // Usamos el hilo principal (Main) porque vamos a mostrar UI (el diálogo de huella)
  private val scope = CoroutineScope(Dispatchers.Main)

  override fun definition() = ModuleDefinition {
    Name("MyAndroidPasskey")

    // --- FUNCIÓN 1: REGISTRAR (Crear Passkey) ---
    AsyncFunction("register") { requestJson: String, promise: Promise ->
      val currentActivity = appContext.currentActivity
      val context = appContext.reactContext

      if (currentActivity == null || context == null) {
        promise.reject("ERR_NO_ACTIVITY", "No se pudo obtener la actividad de Android", null)
        return@AsyncFunction
      }

      scope.launch {
        try {
          val credentialManager = CredentialManager.create(context)

          // Google espera el JSON crudo del estándar WebAuthn
          val createRequest = CreatePublicKeyCredentialRequest(requestJson)

          // Esto abre el popup del sistema
          val result = credentialManager.createCredential(
            context = currentActivity,
            request = createRequest
          )

          // Extraemos la respuesta firmada
          val responseJson = result.data.getString("androidx.credentials.BUNDLE_KEY_REGISTRATION_RESPONSE_JSON")

          if (responseJson != null) {
            promise.resolve(responseJson)
          } else {
            promise.reject("ERR_NO_DATA", "Respuesta vacía de Google", null)
          }
        } catch (e: Exception) {
          // Si el usuario cancela o hay error, cae aquí
          promise.reject("ERR_PASSKEY_CREATE", e.message, e)
        }
      }
    }

    // --- FUNCIÓN 2: LOGIN (Usar Passkey) ---
    AsyncFunction("login") { requestJson: String, promise: Promise ->
      val currentActivity = appContext.currentActivity
      val context = appContext.reactContext

      if (currentActivity == null || context == null) {
        promise.reject("ERR_NO_ACTIVITY", "No se pudo obtener la actividad", null)
        return@AsyncFunction
      }

      scope.launch {
        try {
          val credentialManager = CredentialManager.create(context)

          val option = GetPublicKeyCredentialOption(requestJson)
          val request = GetCredentialRequest(listOf(option))

          val result = credentialManager.getCredential(
            context = currentActivity,
            request = request
          )

          val responseJson = result.credential.data.getString("androidx.credentials.BUNDLE_KEY_AUTHENTICATION_RESPONSE_JSON")

          if (responseJson != null) {
             promise.resolve(responseJson)
          } else {
             promise.reject("ERR_NO_DATA", "Login vacío", null)
          }
        } catch (e: Exception) {
          promise.reject("ERR_PASSKEY_LOGIN", e.message, e)
        }
      }
    }
  }
}