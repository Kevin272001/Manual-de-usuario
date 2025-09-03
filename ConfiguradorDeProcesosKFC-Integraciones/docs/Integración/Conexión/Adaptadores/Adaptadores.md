---
sidebar_position: 2
---


# Gestión de Adapatadores

## Introducción

El módulo de **Adaptadores** en MaxPoint permite la administración de distintos adaptadores utilizados en la integración del sistema. A través de esta sección, los usuarios pueden visualizar la lista de adaptadores existentes, crear nuevos, editar su configuración y consultar detalles específicos.

###  Lista de Adaptadores

En esta sección se muestra la lista de adaptadores creados en el sistema. Cada registro incluye información clave sobre el adaptador, como su código, tipo, nombre, versión, estado y acciones disponibles.

---

###  Filtros de Búsqueda

Los adaptadores pueden ser identificados y filtrados según los siguientes criterios:

|  **Criterio de Filtro** | ℹ️ **Descripción** |
|----------------------------|--------------------|
| 🔢 **Código** | Cada adaptador tiene un código único compuesto por una combinación de letras y números (Ejemplo: `A0001`). |
|  **Tipo de Adaptador** | Indica el tipo de adaptador, pudiendo ser **API** o **Base de Datos**. |
| **Nombre** | El nombre asignado al adaptador por el usuario. |
|  **Versión** | Muestra la versión actual del adaptador. |
|  **Estado** | Indica si el adaptador está **Activo** o **Inactivo**. |

---

###  Acciones Disponibles

Cada adaptador tiene opciones para realizar acciones específicas dentro de la columna **"Acciones"**:

-  **Editar:** Permite modificar la información del adaptador.
- **Visualizar:** Permite ver los detalles del adaptador en un modo de solo lectura.

---

###  Editar

La opción de **Editar** permite modificar la información del adaptador, como su nombre, tipo o versión.

#### Pasos para Editar un Adaptador:

1. Seleccionar el adaptador que deseas modificar.
2. Realizar los cambios necesarios en los campos disponibles.
3. Guardar los cambios.

Al finalizar, aparecerá un mensaje de confirmación:  
`Actualizado correctamente`.

---

### Cambiar el Estado de un Adaptador

Si un adaptador ya no se utilizará, puede cambiarse su estado a **Inactivo**. Del mismo modo, si se necesita reactivar, se puede volver a establecer en **Activo**.

####  Pasos para Cambiar el Estado:

1. Seleccionar el adaptador cuyo estado se desea modificar.
2. Elegir la opción para cambiar su estado.
3. Guardar los cambios.

Al finalizar, aparecerá un mensaje de confirmación:  
`Actualizado correctamente`.

---



## Acceder a la Lista de Adaptadores

Para acceder a la lista de adaptadores disponibles en MaxPoint, sigue estos pasos:

1. Inicia sesión en la plataforma MaxPoint con tus credenciales.
2. En el menú principal, navega a `Configurador` > `Integración` > `Adaptadores`.
3. Se mostrará la lista de adaptadores registrados en el sistema.
4. Si deseas buscar un adaptador específico, utiliza el campo de búsqueda ubicado en la parte superior de la lista.

![Docs Version Dropdown](./img/lista-dapatadores.gif)

Cada adaptador cuenta con la siguiente información:

- **Código**: Identificador único del adaptador.
- **Tipo de adaptador**: Indica el tipo de conexión o base de datos asociada.
- **Nombre**: Nombre asignado al adaptador.
- **Versión**: Versión del adaptador.
- **Estado**: Indica si el adaptador está activo o inactivo.
- **Acciones**: Opciones para editar (✏️) o visualizar los detalles del adaptador (👁️).

## Creación de un Nuevo Adaptador

Para agregar un nuevo adaptador, sigue estos pasos:

1. Accede a la sección `Configurador` > `Integración` > `Adaptadores`.
2. Haz clic en el botón **"Crear adaptador"** ubicado en la parte superior derecha de la pantalla.
3. Se abrirá una pantalla de configuración donde debes ingresar los siguientes datos:
   - **Código**: Identificador único del adaptador.
   - **Tipo de adaptador**: Selecciona el tipo de adaptador (Ej: Base de datos, API, etc.).
   - **Nombre**: Ingresa un nombre descriptivo para el adaptador.
   - **Versión**: Especifica la versión del adaptador.
4. Una vez completados los campos, revisa la información ingresada.
5. Haz clic en **"Guardar"** para registrar el nuevo adaptador en la base de datos.
6. Si la operación es exitosa, aparecerá un mensaje de confirmación y el nuevo adaptador se agregará a la lista de adaptadores.
![Docs Version Dropdown](./img/crear-adaptador.gif)
<img src="" width="500" height="auto" />
:::important
No puede existir requisitos duplicados por nombre y version
:::

![Docs Version Dropdown](./img/crear-adaptador.gif)

## Edición de un Adaptador

Si necesitas modificar la información de un adaptador existente, sigue estos pasos:

1. Accede a la sección `Configurador` > `Integración` > `Adaptadores`.
2. Busca el adaptador que deseas editar en la lista.
3. Haz clic en el ícono de editar (✏️) ubicado en la columna de acciones.
4. Se abrirá la pantalla de edición con la información actual del adaptador.
5. Modifica los datos necesarios, como el nombre, tipo de adaptador o versión.
6. Revisa la información actualizada y haz clic en **"Guardar"** para confirmar los cambios.
7. Aparecerá un mensaje de confirmación indicando que los cambios han sido guardados exitosamente.

![Docs Version Dropdown](./img/editar-adaptador.gif)
<img src="" width="500" height="auto" />
:::important
No puede existir requisitos duplicados por nombre y version
:::


### Activación de Adaptador
1. Accede a la sección `Configurador` > `Conexion` > `Adaptador`.
2. Busca el Adaptador que deseas Activar en la lista.
3. Haz clic en el ícono de activar (👁️‍🗨️) ubicado en la columna de acciones.
4. Aparecerá un cuadro de diálogo de confirmación con la pregunta **"¿Está seguro que desea activar?"**.
5. Confirma la acción haciendo clic en **"Sí, activar"**.
6. El adaptador será marcado como inactivo y quedará disponible solo para lectura.
7. Aparecerá un mensaje de confirmación indicando que el repositorio ha sido activado correctamente.

![Docs Version Dropdown](./img/adaptador-activo.gif)
<img src="" width="500" height="auto" />

### Inactivación de RepositorioAdapatadores

Si un adapatador ya no está en uso y debe ser inactivado, sigue estos pasos:

1. Accede a la sección `Configurador` > `Conexion` > `Adaptador`.
2. Busca el Adaptador que deseas inactivar en la lista.
3. Haz clic en el ícono de inactivar (👁️‍🗨️) ubicado en la columna de acciones.
4. Aparecerá un cuadro de diálogo de confirmación con la pregunta **"¿Está seguro que desea inactivar?"**.
5. Confirma la acción haciendo clic en **"Sí, inactivar"**.
6. El Adaptador será marcado como inactivo y quedará disponible solo para lectura.
7. Aparecerá un mensaje de confirmación indicando que el repositorio ha sido inactivado correctamente.
![Docs Version Dropdown](./img/inactivar.gif)
<img src="" width="500" height="auto" />

## Conclusión

El módulo de **Adaptadores** en MaxPoint facilita la gestión y administración de los adaptadores dentro del sistema, permitiendo su creación, modificación y consulta de manera eficiente y ordenada.
