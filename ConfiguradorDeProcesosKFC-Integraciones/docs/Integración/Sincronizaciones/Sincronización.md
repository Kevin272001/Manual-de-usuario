---
title: Sincronizaciones
description: Manual de Usuario para la gestión de sincronizaciones en MaxPoint.
---

# Sincronizaciones

:::info Nota Importante
El usuario debe contar con los permisos adecuados para realizar acciones dentro del módulo de sincronizaciones.
:::

## Introducción
Este manual de usuario detalla los pasos necesarios para gestionar las sincronizaciones en MaxPoint. El módulo de **Sincronizaciones** permite listar, crear, editar, ejecutar y eliminar sincronizaciones de forma eficiente.



## Listar Sincronizaciones

Al acceder al módulo, encontrarás una tabla que presenta las sincronizaciones registradas. A continuación, se describen los campos principales de la tabla:

| **Campo**               | **Descripción**                                                                                          |
|--------------------------|----------------------------------------------------------------------------------------------------------|
| **Nombre**               | Visualiza el nombre de la sincronización.                                                               |
| **Hora de Sincronización** | Muestra la fecha y hora de ejecución o programación (formato `dd/mm/yyyy hh:mm:ss`).                  |
| **Estados**              | Estados generados por el sistema como *Exitoso*, *En ejecución*, *Error*, *Cancelado* o *Programado*.    |
| **Observaciones**        | Describe el resultado de la sincronización.                                                             |
| **Acciones**             | Opciones disponibles para interactuar con cada sincronización registrada (detalladas más adelante).     |

:::tip Filtrado y Navegación
Usa la barra de búsqueda para localizar sincronizaciones específicas por nombre. Ajusta la paginación entre 10, 20, 50 o 100 registros, según sea necesario.
:::

![Vista inicial del módulo de sincronizaciones](./imgg/inicio.gif)

## Crear una Sincronización

### Pasos para Crear
#### 1. Verificar Acceso al Módulo
Antes de iniciar, asegúrate de estar dentro del módulo **Sincronizaciones**:
1. Navega a `Configurador` > `Sincronizaciones`.
2. Haz clic en el botón **"Nueva Sincronización"**.
3. Completa los siguientes campos:

| **Campo**                | **Descripción**                                                                                                 |
|--------------------------|---------------------------------------------------------------------------------------------------------------|
| **Nombre de Sincronización** | Texto alfanumérico (máximo 100 caracteres). Campo obligatorio.                                               |
| **Integraciones**         | Selecciona una o varias integraciones disponibles. Campo obligatorio.                                          |
| **Estado**                | Elige entre los estados disponibles (*Programado*, *Cancelado*, etc.).                                         |
| **País**                  | Selecciona el país correspondiente. Campo obligatorio.                                                        |
| **Empresa**               | Elige la empresa asociada. Campo obligatorio.                                                                 |
| **Franquicia**            | Selecciona una franquicia específica. Campo obligatorio.                                                      |
| **Restaurante**           | Indica el restaurante relacionado. Campo obligatorio.                                                         |
| **Programar Sincronización** | Activa el switch para programar la sincronización en una fecha y hora específicas.                           |

3. Haz clic en **"Guardar"** para registrar la sincronización.
4. Si programaste la sincronización, se mostrará un resumen con los detalles registrados.

:::caution Precaución
No se pueden editar sincronizaciones que ya hayan sido ejecutadas.
:::

![Creación de sincronizaciones](./imgg/crear.gif)



## Sincronización Programada

### Pasos para Programar una Sincronización

#### 1. Verificar Acceso al Módulo
Antes de iniciar, asegúrate de estar dentro del módulo **Sincronizaciones**:
2. Navega a `Configurador` > `Sincronizaciones`.

#### 2. Crear una Nueva Sincronización
1. Haz clic en el botón **"Crear sincronización"**.
2. Completa los campos necesarios:
   - **Nombre:** Define un nombre único.
   - **País, Empresa, Franquicia, Restaurante:** Llena los campos según la estructura requerida.
   - **Integraciones:** Selecciona las integraciones asociadas.
3. Activa el switch de **"Programar sincronización"**:
   - Configura el rango de fechas y horarios específicos.
4. Haz clic en **"Guardar"**.

:::important
Los campos obligatorios deben completarse para evitar errores al guardar.
:::

#### 3. Confirmar y Finalizar la Programación
1. Al guardar, aparecerá un mensaje: **"Sincronización registro guardado con éxito"**.
2. Selecciona la opción **"Programar"** para finalizar.
3. El sistema regresará al menú principal y mostrará la sincronización registrada.

![Edición de sincronizaciones](./imgg/programar.gif)



## Acciones Disponibles

### Editar una Sincronización
1. Ubica la sincronización en la tabla y haz clic en el ícono de **editar**.
2. Modifica los campos necesarios, los cuales son:
   - **Nombre de Sincronización**
   - **País**
   - **Franquicia**
   - **Integraciones**
   - **Empresa**
   - **Restaurante**
3. Haz clic en **"Guardar"** para aplicar los cambios.

:::tip Consideración
Solo se pueden editar sincronizaciones en estado *Programado*. Asegúrate de verificar la información antes de guardar los cambios.
:::

![Edición de sincronizaciones](./imgg/editars.gif)



### Ejecutar una Sincronización
1. Ubica la sincronización que deseas ejecutar en la tabla, sin importar su estado actual (*Error*, *Programado*, etc.).
2. Haz clic en el botón **"Ejecutar"** (representado por un ícono de flecha circular en la columna de acciones).
3. Aparecerá un cuadro de diálogo de confirmación con el mensaje: **"¿Está seguro que desea Ejecutar?"**.
   - Selecciona **"Sí, continuar"** para proceder con la ejecución.
   - Si deseas cancelar, selecciona **"No, regresar"**.
4. Una vez confirmada, el sistema procesará la sincronización inmediatamente.

:::tip Sugerencia
Antes de confirmar la ejecución, asegúrate de haber revisado las observaciones en caso de sincronizaciones fallidas.
:::



### Eliminar una Sincronización
1. Localiza la sincronización en la tabla.
2. Haz clic en el botón **"Eliminar"** (trash can icon).
3. Confirma la acción en la ventana emergente.

:::warning Restricción
No se pueden eliminar sincronizaciones ya ejecutadas.
:::

---

## Comportamiento del Sistema

| **Funcionalidad**       | **Descripción**                                                                                          |
|-------------------------|----------------------------------------------------------------------------------------------------------|
| **Errores**             | En caso de fallo, el estado cambia a *Error* con el mensaje _"Error al sincronizar la información"_.     |
| **Límite de Ejecuciones** | Una sincronización puede ejecutarse manualmente hasta 4 veces.                                         |
| **Intentos Automáticos** | El sistema intenta sincronizar hasta 3 veces en caso de error antes de bloquear la sincronización.      |
| **Fechas Automáticas**   | Si no se programa una sincronización, el sistema asigna fecha y hora de ejecución automáticamente.       |



## Última Actualización

Este manual fue actualizado por última vez el **14 de marzo de 2025**.


## Conclusión

El módulo de sincronizaciones es una herramienta esencial en MaxPoint para gestionar eficientemente el flujo de datos. Este manual de usuario te guía en el uso adecuado de las funcionalidades clave para mantener un sistema organizado y consistente.

## Última Actualización

Este manual fue actualizado por última vez el **14 de marzo de 2025**.