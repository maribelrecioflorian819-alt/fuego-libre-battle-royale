# Fuego Libre — Battle Royale & Portales 4v4 (v1.1 Mejorado + APK Android)

Shooter 3D en primera persona inspirado en **Free Fire**, construido con Three.js r169 + TypeScript + Vite y empaquetado para **Android (APK)** mediante Capacitor 6. 100 % offline, contra IA, con progreso guardado localmente (`localStorage`).

## Modos de juego

- **Battle Royale (BR)**: 32 combatientes en el mapa **Bermuda Rift**, escuadrón 4v4+ (tú + 3 aliados IA contra 7 escuadrones) o Solo. Avión de salto, caída libre con paracaídas, 8 zonas de salto, botín por rareza, muros **Gloo**, zona segura en 6 fases, cajones aéreos con botín legendario y personajes con habilidades (**Alok, Kelly, Hayato, Andrew**).
- **Portales 4v4 (TDM)**: tú + 3 aliados contra 4 enemigos IA, meta de 50 puntos, reaparición rápida y 8 pares de portales dimensionales siempre abiertos.

## Novedades de la versión 1.1.0

1. **Apuntado asistido configurable** (`Ajustes → Apuntado asistido`): suaviza y acerca la mira hacia enemigos dentro de un pequeño cono de retícula, comprobando línea de visión (`lineOfSight`) para no apuntar a través de paredes. Pensado para controles táctiles.
2. **Dificultad de la IA seleccionable** (`Ajustes → Dificultad de la IA`): **Fácil** (dispersión ×1.65, daño ×0.7), **Normal** (valores originales) o **Difícil** (dispersión ×0.65, daño ×1.35). Se aplica al instante y persiste entre partidas.
3. **Estadísticas en la tarjeta de perfil del lobby**: victorias totales, bajas acumuladas y récord de bajas en una partida.
4. **APK Android** (`com.fuegolibre.battleroyale`, versión `1.1.0` / `versionCode 2`, `targetSdkVersion 34`, `minSdk 22`): pantalla horizontal (`sensorLandscape`), icono y nombre propios, compilado y verificado.
5. **Integración continua del APK** (`ci/build-apk.yml`): compila el juego web, genera el proyecto Capacitor Android, construye el APK firmado y lo publica como artefacto de GitHub Actions y en **GitHub Releases** (`tag: apk-latest`).

## Estructura de este repositorio

Los archivos principales de configuración y las mejoras de perfil/ajustes están directamente en el repositorio. Los recursos binarios originales (modelos GLB, texturas WebP, sonidos, animaciones JSON) y el resto de módulos TS se restauran de forma automática durante la compilación de CI desde el paquete base verificado (`BASE_ASSETS_URL` en `ci/build-apk.yml`, usando `cp -rn` para nunca sobrescribir archivos ya presentes en el repo).

El código fuente completo (incluyendo `src/main.ts` y `index.html` mejorados) está también disponible en el paquete `FuegoLibre-Codigo-Mejorado-v1.1.zip`.

## Compilar localmente (web o APK)

```bash
npm install
npm run build            # web -> dist/

# APK Android (requiere JDK 17 completo con jlink y Android SDK 34)
npx cap add android      # solo la primera vez
npx cap sync android
cd android && ./gradlew assembleDebug --no-daemon
# Salida: android/app/build/outputs/apk/debug/app-debug.apk
```

## Publicar el APK en GitHub Releases con tu cuenta

El token de automatización utilizado para crear este repositorio no tenía los permisos OAuth `workflow` ni escritura de archivos binarios. Para activar el workflow y/o subir el APK precompilado usando tus propias credenciales:

```bash
# Desde el ZIP del código fuente descomprimido:
bash scripts/activar-y-publicar-apk.sh
```

O manualmente con GitHub CLI (`gh`):

```bash
cp ci/build-apk.yml .github/workflows/build-apk.yml   # crea la carpeta antes
git add . && git commit -m "ci: activar build APK" && git push

# Para subir el APK ya compilado directamente a Releases:
gh release create apk-latest --title "Fuego Libre v1.1.0 — APK Android" --notes "Fuego Libre para Android"
gh release upload apk-latest --clobber FuegoLibre-BattleRoyale-v1.1.apk#FuegoLibre-BattleRoyale.apk
```

## Instalación en Android

1. Descarga `FuegoLibre-BattleRoyale.apk`.
2. Ábrelo en tu móvil y acepta **Instalar aplicaciones desconocidas** para tu navegador/gestor de archivos.
3. Si Play Protect muestra un aviso, es normal para un APK firmado con certificado de depuración local; el juego solo solicita el permiso `INTERNET` y funciona 100 % offline.

## Créditos

Three.js (MIT), plantilla `portal-fps` y recursos de plantilla empaquetados localmente. Proyecto independiente sin afiliación con Garena; «Free Fire» se menciona únicamente como referencia jugable.
