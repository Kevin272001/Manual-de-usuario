---
title: Integraciones
description: Guía detallada sobre la gestión de integraciones en MaxPoint.
---

# Integraciones

## Introducción
Este manual de usuario detalla los procesos de gestión, visualización y edición dentro del módulo de **Integraciones** en MaxPoint. A través de esta guía, se busca facilitar el uso y mantenimiento del sistema.



## Lista de Integraciones
Al acceder al módulo de **Integraciones**, se presenta una tabla con la siguiente información:

| **Campo**           | **Descripción**                                                                                  |
|----------------------|--------------------------------------------------------------------------------------------------|
| **Código**           | Código único que identifica de manera precisa a la integración.                                 |
| **Nombre**           | Nombre de la integración, definido para facilitar su identificación dentro del sistema.         |
| **Integrador**       | Indica el integrador seleccionado del catálogo.                                                 |
| **Procesos**         | Lista de los nombres de procesos asociados a la integración, separados por comas.               |
| **País**             | País relacionado con la integración (si aplica).                                                |
| **Franquicia**       | Franquicia asociada a la integración (si aplica).                                               |
| **Respuestas**       | Especifica si el sistema retornará una respuesta después de procesar los datos: **Sí** o **No**. |
| **Estado**           | Estado actual de la integración: puede ser **Activo** 🟢 o **Inactivo** 🔴.                       |
| **Acciones**         | Opciones disponibles para: editar, activar/inactivar, o visualizar el contenido generado.        |

:::tip Filtrado Rápido
Utiliza la barra de búsqueda para localizar integraciones específicas **por su nombre**.
:::

![Vista inicial de las integraciones](./img/inicial.gif)



## Creación de una Integración

### Pasos para Crear una Nueva Integración
1. Haz clic en el botón **"Crear integración"**.
2. Completa los siguientes campos:
   - **Integrador**: Selecciona el integrador del catálogo.
   - **Nombre de la integración**: Introduce un nombre significativo y único para la integración.
   - **Lotes de carga**:
     - Si hay demasiada información, indícalo y el sistema dividirá automáticamente los datos en lotes más pequeños.
     - Especifica el tamaño de los lotes en función de la capacidad del sistema y los datos disponibles.
   - **País** *(opcional)*: Selecciona un país, si aplica.
   - **Franquicia** *(opcional)*: Selecciona la franquicia asociada, si es necesario.
   - **Retornar una respuesta**: Selecciona "Sí" si necesitas que el sistema envíe una confirmación después de procesar los datos, o "No" si no es necesario.

3. **Asignar Procesos a la Integración**:
   - Selecciona el **Tipo de Proceso** (Carga, Extracción, Transformación).
   - Elige el proceso específico en la lista.
   - Haz clic en **"Agregar proceso"** para añadir los procesos necesarios.

4. **Guardar la Integración**:
   - Revisa toda la información ingresada.
   - Haz clic en el botón **"Guardar"** para registrar la nueva integración.
   - Si la operación es exitosa, el sistema mostrará un mensaje de confirmación.

:::caution Precaución
Una vez creada, la integración no se puede eliminar desde la interfaz de usuario.
:::

![Proceso de creación de una integración](./img/crear.gif)



## Acciones Disponibles

### Visualización del Contenido Generado
En la columna de **Acciones**, al dar clic en la opción "Visualizar", se abrirá una ventana donde se mostrará todo el contenido generado durante la creación de la integración.

#### Funcionalidades:
- **Ver Contenido**: El usuario puede revisar todo el contenido generado de forma detallada.
- **Copiar Contenido**: Desde la misma ventana, se puede copiar el contenido generado para usarlo donde sea necesario.

#### Cómo usar esta opción:
1. Localiza la integración deseada en la tabla.
2. Haz clic en la opción **"Visualizar"** para abrir el contenido generado en una ventana.
3. Revisa la información y, si es necesario, haz clic en el botón de **"Copiar Contenido"** para llevarlo al portapapeles.



### Activación/Inactivación de Integraciones

1. Busca la integración en la tabla.
2. Haz clic en la opción **"Activar/Inactivar"**.
3. Si la integración está vinculada a una sincronización bajo el mismo código, se mostrará un **alerta** con el mensaje:  
   **"No se permitirá inactivar una integración que se encuentra vinculada a una sincronización bajo el mismo código."**
4. En caso contrario, confirma la acción en la ventana emergente.

![Cambio de estado en una integración](./img/estado1.gif)



## Edición de una Integración

Para modificar una integración existente:

1. Busca la integración en la tabla y haz clic en la opción de **editar**.
2. Cambia los campos necesarios (por ejemplo, lotes de carga o procesos asociados).
3. Haz clic en **"Guardar"** para actualizar la información.

![Proceso de edición de una integración](./img/editar1.gif)



## Conclusión
El módulo de integraciones en MaxPoint es una herramienta robusta que permite gestionar y documentar eficientemente las integraciones. Con la funcionalidad de **Visualizar**, los usuarios pueden consultar y copiar el contenido generado, mientras que las reglas específicas, como la prohibición de inactivar integraciones vinculadas a sincronizaciones, aseguran la consistencia y estabilidad en el manejo de datos. Además, las opciones de edición y activación/inactivación aseguran que las integraciones se mantengan alineadas con las necesidades del sistema.

## Última Actualización

Este manual fue actualizado por última vez el **14 de marzo de 2025**.

