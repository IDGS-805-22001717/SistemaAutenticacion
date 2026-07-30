# SelloID — Sistema de Autenticación en Angular

Aplicación Angular 21 (standalone components + signals) que consume la Web API
`AuthenticationAPI` (ASP.NET Core + Microsoft Identity + JWT) para registrar y
autenticar usuarios.

## Flujo implementado

1. **Landing page** con nombre de la app y dos botones: **Registrar usuario** y **Login**.
2. **Registro** en modal (nombre, correo, contraseña con validación de política de
   Identity). Al terminar, muestra una notificación de éxito y regresa a la landing.
3. **Login** en modal (correo + contraseña, con validación de formulario). Si es
   correcto, redirige a `/usuario`.
4. **`/usuario`** es una ruta protegida (`authGuard`): si no hay sesión, redirige
   automáticamente a la landing. Muestra nombre completo, correo, token JWT y roles
   (obtenidos de `GET /api/Auth/me`).
5. Botón **Cerrar sesión** en `/usuario`: llama a `POST /api/Auth/Logout`, borra la
   sesión local y regresa a la landing.

## Estructura

```
src/app/
  core/
    models/auth.models.ts        # Interfaces alineadas a los DTO de la API
    services/auth-service.ts     # Login, registro, logout, estado de sesión (signals)
    services/toast-service.ts    # Notificaciones
    guards/auth-guard.ts         # Protege la ruta /usuario
    interceptors/auth-interceptor.ts  # Agrega el header Authorization: Bearer
  features/
    landing/                     # Landing page
    usuario/                     # Página protegida
    auth/register-modal/         # Modal de registro
    auth/login-modal/            # Modal de login
  shared/toast/                  # Componente de notificaciones
```

## Requisitos

- Node.js 22+ y npm
- La Web API `AuthenticationAPI` corriendo (por defecto en `http://localhost:5062`)

## Instalación y ejecución

```bash
npm install
npm start
```

La app queda disponible en `http://localhost:4200`.

Si tu API corre en otra URL o puerto, actualiza `apiUrl` en:
`src/environments/environment.development.ts` (y `environment.ts` para producción).

## ⚠️ Paso obligatorio en la Web API: habilitar CORS

Tu proyecto `AuthenticationAPI` **no tiene CORS configurado**. Como Angular (puerto
4200) y la API (puerto 5062/7129) son orígenes distintos, el navegador bloqueará las
peticiones hasta que agregues una política de CORS. No modifiqué tu proyecto de la API
(como pediste), pero necesitas agregar esto tú mismo en `Program.cs`:

```csharp
// 1) Antes de "var app = builder.Build();", agrega la política:
builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularClient", policy =>
    {
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
```

```csharp
// 2) Después de "app.UseHttpsRedirection();" y ANTES de "app.UseAuthentication();",
//    agrega:
app.UseCors("AngularClient");
```

Sin este paso, verás errores de CORS en la consola del navegador al intentar
registrar/iniciar sesión.

## Notas técnicas

- El token JWT se guarda en `localStorage` y se agrega automáticamente a las
  peticiones mediante `authInterceptor`.
- Después de un login exitoso, se llama a `GET /api/Auth/me` para obtener nombre,
  correo y roles (esos datos no vienen en la respuesta de `/api/Auth/Login`).
- La validación de contraseña en el modal de registro replica la política configurada
  en `Program.cs` de Identity (mínimo 8 caracteres, mayúscula, minúscula, dígito y
  símbolo) para reducir rechazos del servidor.
