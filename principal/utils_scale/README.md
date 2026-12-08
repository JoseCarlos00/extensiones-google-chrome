# Ficha para publicar la extensión

## Descripción del propósito único

Utils SCALE amplía la interfaz RF de Manhattan SCALE con herramientas para facilitar tareas operativas de manejo de contenedores, órdenes de trabajo y transferencias a dock.

## Justificación de acceso

La extensión no declara permisos de Chrome en `permissions`. Requiere acceso a las páginas de Manhattan SCALE RF indicadas en el manifiesto para integrar sus herramientas en esas pantallas.

## Datos para Chrome Web Store

### Nombre

Utils SCALE

### Descripción breve

Herramientas complementarias para agilizar tareas operativas en la interfaz RF de Manhattan SCALE.

### Descripción detallada

Utils SCALE incorpora herramientas complementarias en la interfaz web RF de Manhattan SCALE:

- **Reimpresión de documentos:** agrega una opción en *Close Container* para solicitar la reimpresión de documentos de un contenedor cerrado seleccionado.
- **Validación de LPN:** en las pantallas de órdenes de trabajo, valida que el LPN tenga el formato `FMA` seguido de 10 dígitos antes de continuar.
- **Autocompletado de datos:** completa el dígito de verificación o la ubicación de origen cuando la pantalla proporciona valores admitidos por la operación.
- **Transferencia inmediata a dock:** muestra la respuesta de SCALE y actualiza la pantalla después de una transferencia exitosa.

Las herramientas se integran en las pantallas RF correspondientes y están diseñadas para el entorno de Manhattan SCALE de Fantasías Miguel.

### Novedades de esta versión

- Validación del formato de LPN en el flujo de órdenes de trabajo.
- Autocompletado de dígito de verificación y de ubicaciones de origen admitidas.
- Mejora del flujo de transferencia inmediata a dock.
