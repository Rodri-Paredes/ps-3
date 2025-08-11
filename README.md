# 🔐 Aplicación de Autenticación con React, Vite y Firebase

Una aplicación web moderna de autenticación construida con React, Vite y Firebase Authentication.

## 🚀 Características

- ✅ Sistema completo de autenticación (Login/Registro)
- ✅ Dashboard protegido para usuarios autenticados
- ✅ Diseño responsive y moderno
- ✅ Manejo de estados de carga y errores
- ✅ Persistencia de sesión
- ✅ Integración completa con Firebase

## 🛠️ Tecnologías Utilizadas

- **Frontend**: React 18 + TypeScript + Vite
- **Estilos**: Tailwind CSS
- **Autenticación**: Firebase Authentication
- **Routing**: React Router DOM
- **Iconos**: Lucide React
- **Hosting**: Firebase Hosting

## 📋 Configuración Inicial

### 1. Configurar Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita Authentication y selecciona "Email/Password" como proveedor
4. Ve a "Project Settings" → "General" → "Your apps"
5. Crea una nueva web app y copia la configuración

### 2. Configurar las Variables de Firebase

Edita el archivo `src/firebase/config.ts` y reemplaza la configuración con tus datos de Firebase:

```typescript
const firebaseConfig = {
  apiKey: "tu-api-key-aqui",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

### 3. Configurar Firebase CLI

```bash
# Instalar Firebase CLI globalmente
npm install -g firebase-tools

# Hacer login en Firebase
firebase login

# Inicializar el proyecto
firebase init

# Seleccionar:
# - Hosting: Configure files for Firebase Hosting
# - Usar proyecto existente
# - Public directory: dist
# - Single-page app: Yes
# - GitHub deploys: No
```

## 🚀 Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de la build
npm run preview
```

## 📦 Deploy

### Deploy a Firebase Hosting

```bash
# Construir la aplicación
npm run build

# Deploy a Firebase
firebase deploy

# Deploy solo hosting
firebase deploy --only hosting
```

### Deploy a GitHub

1. Haz push de tu código a GitHub:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Ve a GitHub Actions para configurar CI/CD automático (opcional)

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Dashboard.tsx      # Panel principal del usuario
│   ├── Login.tsx         # Componente de inicio de sesión
│   ├── Register.tsx      # Componente de registro
│   └── ProtectedRoute.tsx # Componente para rutas protegidas
├── context/
│   └── AuthContext.tsx   # Context para manejo de autenticación
├── firebase/
│   └── config.ts         # Configuración de Firebase
├── App.tsx              # Componente principal
└── main.tsx            # Punto de entrada de la aplicación
```

## 🔐 Funcionalidades de Autenticación

### Login
- Validación de email y contraseña
- Mensajes de error personalizados
- Estados de carga
- Redirección automática al dashboard

### Registro
- Validación de campos obligatorios
- Confirmación de contraseña
- Creación de perfil de usuario
- Validación de fortaleza de contraseña

### Dashboard
- Información del usuario actual
- Estadísticas del sistema
- Acciones rápidas
- Opción de cerrar sesión

### Protección de Rutas
- Rutas protegidas que requieren autenticación
- Redirección automática a login si no está autenticado
- Persistencia de sesión entre recargas

## 🎨 Diseño

- **Gradientes modernos** para fondos atractivos
- **Efectos glassmorphism** con backdrop-blur
- **Animaciones suaves** para transiciones
- **Diseño responsive** para todos los dispositivos
- **Sistema de colores consistente** a lo largo de la aplicación

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Vista previa de la build de producción
- `npm run lint` - Ejecuta el linter
- `firebase deploy` - Despliega a Firebase Hosting

## 🌐 URLs de Deploy

Después del deploy, tendrás dos URLs:

1. **GitHub**: `https://tu-usuario.github.io/tu-repositorio`
2. **Firebase**: `https://tu-proyecto-firebase.web.app`

## 📝 Notas Importantes

- Asegúrate de configurar correctamente Firebase antes del deploy
- Las credenciales de Firebase deben estar configuradas en `src/firebase/config.ts`
- Para producción, considera usar variables de entorno para las credenciales
- Habilita solo los métodos de autenticación que necesites en Firebase Console

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue primero para discutir qué te gustaría cambiar.

## 📄 Licencia

MIT License - ve el archivo LICENSE para más detalles.