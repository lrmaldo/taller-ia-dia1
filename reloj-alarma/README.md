# ⏰ Reloj Digital Interactivo con Alarma

Un reloj digital moderno y funcional con sistema de alarma, desarrollado con **JavaScript vanilla** (sin frameworks).

## 🎯 Características

### 📱 Display Principal
- **Reloj digital grande** en formato HH:MM:SS con efecto de pantalla LED
- **Fecha completa** en español: "Lunes, 26 de Noviembre de 2024"
- **Saludo dinámico** según la hora del día:
  - 🌅 Buenos días (6:00 - 11:59)
  - ☀️ Buenas tardes (12:00 - 17:59)
  - 🌙 Buenas noches (18:00 - 5:59)

### ⏰ Sistema de Alarma
- **Input type="time"** para seleccionar la hora deseada
- **Botón "Establecer Alarma"** para activar
- **Botón "Cancelar Alarma"** para desactivar
- **Indicador visual** con círculo pulsante cuando la alarma está activa
- **Validación** de hora futura

### 🔔 Cuando Suena la Alarma
- **Notificación modal** grande y visible
- **Animación de parpadeo** en el reloj
- **Sonido de alerta** (simulado con alert)
- **Vibración** en dispositivos móviles que lo soporten
- **Desactivación automática** después de sonar

### ⚙️ Opciones Adicionales
- **Botón toggle** para alternar entre formato 24h y 12h
- **Interfaz responsiva** para móviles y desktop
- **Efectos visuales**: parpadeos, sombras de luz, animaciones suaves

## 📁 Estructura de Archivos

```
reloj-alarma/
├── index.html      # Estructura HTML
├── styles.css      # Estilos CSS (diseño digital moderno)
└── main.js         # Lógica JavaScript (comentada)
```

## 🚀 Cómo Usar

1. **Abre `index.html`** en tu navegador
2. **Observa** el reloj actualizándose cada segundo
3. **Para establecer alarma**:
   - Haz clic en el input de hora
   - Selecciona la hora deseada (debe ser futura)
   - Haz clic en "Establecer Alarma"
4. **El indicador verde** mostrará que la alarma está activa
5. **Cuando llegue la hora**:
   - Aparecerá una notificación roja
   - El reloj parpadeará
   - Se reproducirá una alerta
6. **Haz clic en "Aceptar"** para cerrar la notificación

## 💻 Conceptos de JavaScript Implementados

### `setInterval()`
```javascript
// Ejecuta una función cada 1000 ms (1 segundo)
estado.intervaloReloj = setInterval(actualizarReloj, 1000);
```

### Formateo de Números
```javascript
// Convierte 5 -> "05", 15 -> "15"
function formatearDosDigitos(num) {
    return num.toString().padStart(2, '0');
}
```

### Comparación de Horas
```javascript
// Compara hora actual con hora de alarma
const horaActual = `${horas}:${minutos}`;
if (horaActual === estado.horaAlarma) {
    activarAlarma();
}
```

### Validación
```javascript
// Valida que la hora sea futura
if (!esHoraFutura(horaSeleccionada)) {
    alert('Por favor, selecciona una hora futura');
    return;
}
```

### Event Listeners
```javascript
// Escucha clics en botones
elementos.btnEstablecerAlarma.addEventListener('click', establecerAlarma);
```

### Manipulación del DOM
```javascript
// Añade/quita clases CSS
elementos.reloj.classList.add('alarma-sonando');
elementos.notificacion.classList.remove('oculto');
```

## 🎨 Características Visuales

- **Colores tema oscuro** con acentos verdes fluorescentes
- **Efecto LED vintage** en el display del reloj
- **Animación de parpadeo** durante la alarma
- **Gradientes modernos** en botones
- **Efecto glassmorphism** en contenedores
- **Responde a 500px** de ancho (mobile-friendly)

## 📝 Flujo del Programa

```
INICIO
  ↓
[CADA SEGUNDO]
  ├─ Obtener hora/fecha actual
  ├─ Mostrar en pantalla
  ├─ Verificar si alarma debe sonar
  │   └─ Si hora actual = hora alarma → ACTIVAR ALARMA
  │       ├─ Mostrar notificación
  │       ├─ Animar reloj
  │       └─ Reproducir sonido
  └─ Volver a paso 1

[USUARIO INTERACTÚA]
  ├─ Establece alarma → Validar hora futura
  ├─ Cancela alarma → Desactivar todo
  ├─ Alterna 24h/12h → Cambiar formato
  └─ Dimite notificación → Cerrar modal
```

## 🔧 Personalización

### Cambiar Colores
Edita en `styles.css`:
- Color verde: `#64ff7f` → tu color preferido
- Color rojo alarma: `#ff4444` → tu color
- Fondo: Gradiente en `body`

### Cambiar Sonido
En `main.js`, modifica la función `reproducirAlarmaAudio()` para usar un archivo de audio real:
```javascript
const audio = new Audio('tu-sonido.mp3');
audio.play();
```

### Añadir Múltiples Alarmas
Modifica `estado` para usar un array de alarmas en lugar de una sola.

## ✨ Extras Implementados

✅ Saludo dinámico según hora del día  
✅ Formato 24h/12h con toggle  
✅ Validación de hora futura  
✅ Animaciones CSS avanzadas  
✅ Vibración en móviles  
✅ Interfaz totalmente responsiva  
✅ Código bien comentado  

## 🌐 Compatibilidad

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Navegadores móviles

## 📚 Recursos Utilizados

- **JavaScript Vanilla**: Sin dependencias externas
- **CSS3**: Gradientes, animaciones, flexbox, grid
- **HTML5**: Semantic markup
- **Web APIs**: 
  - `Date` para fecha/hora
  - `setInterval` para actualización
  - `classList` para manipular clases
  - `navigator.vibrate` para vibración

---

**Autor**: Desarrollo web interactivo  
**Fecha**: Noviembre 2024  
**Licencia**: Libre de usar y modificar
