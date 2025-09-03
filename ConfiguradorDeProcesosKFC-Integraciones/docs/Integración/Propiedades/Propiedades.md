---
sidebar_position: 6
---


#  Gestión de Propiedades 

## Introducción
El presente documento tiene como objetivo especificar la documentación generada en cada una de las fases de la metodología RUP (Rational Unified Process) aplicadas durante el desarrollo del módulo de administración de propiedades.
 Este documento proporciona una descripción detallada de las funcionalidades disponibles, incluyendo la visualización, edición, creación, activación e inactivación, así como la configuración de autenticación en repositorios.

##  Lista de Propiedades

En la sección **Propiedades**, se muestra una tabla con las siguientes columnas:

- **Código:** Identificador único de la propiedad.
- **Entidad:** Nombre de la entidad a la que pertenece la propiedad.
- **Nombre:** Nombre de la propiedad.
- **Tipo:** Tipo de dato de la propiedad (decimal, string, uuid, etc.).
- **Estado:** Indica si la propiedad está **activa** o **inactiva**.
- **Acciones:** Permite editar o visualizar los detalles de la propiedad.

## Funcionalidades

### Acceder a la Lista de Propiedades

Para acceder a la lista de Propiedades en MaxPoint, sigue estos pasos:

1. Inicia sesión en la plataforma MaxPoint con tus credenciales.
2. En el menú principal, navega a `Configurador` > `Conexion ` > `Propiedades`.
3. Se mostrará la lista de  propiedades registrados en el sistema.
4. Utiliza el campo de búsqueda  ubicado en la parte superior de la lista.Si debes buscar una propiedad hazlo unicamente solo por el  **nombre**. 

Cada Propiedad  cuenta con la siguiente información:

- **Código:** Identificador único de la propiedad.
- **Entidad:** Nombre de la entidad a la que pertenece la propiedad.
- **Nombre:** Nombre de la propiedad.
- **Tipo:** Tipo de dato de la propiedad (decimal, string, uuid, etc.).
- **Estado:** Indica si la propiedad está **activa** o **inactiva**.
- **Acciones:** Permite editar o visualizar los detalles de la propiedad.

![Docs Version Dropdown](./img/lista-propiedades.gif)
<img src="" width="500" height="auto" />

## Creación de Propiedades

Para crear una nueva propiedad, el usuario debe:

1. Acceder a la sección **Propiedades** y hacer clic en el botón **"Crear propiedades"**.
2. Rellenar los campos:
   - **Entidad:** Seleccionar la entidad a la que pertenece la propiedad.
   - **Nombre:** Definir un nombre único.
   - **Tipo:** Seleccionar el tipo de dato de la propiedad.
3. Hacer clic en el botón **"Guardar"** para registrar la nueva propiedad.

![Docs Version Dropdown](./img/crear-propiedades.gif)
<img src="" width="500" height="auto" />
:::important
No deben existir registros duplicados en la misma entidad ,con e mismo nombre .
:::

## Edición de Propiedades

Para modificar una propiedad existente:

1. En el listado de propiedades, seleccionar el ícono de edición en la fila correspondiente.
2. Ajustar los valores de **Entidad, Nombre y Tipo** según sea necesario.
3. Hacer clic en **"Actualizar"** para guardar los cambios.
![Docs Version Dropdown](./img/editar-propieda2.gif)
<img src="" width="500" height="auto" />

### Activación de Propidades
1. Accede a la sección `Configurador` > `Propiedades`.
2. Busca ela Propiedad que deseas Activar en la lista.
3. Haz clic en el ícono de activar (👁️‍🗨️) ubicado en la columna de acciones.
4. Aparecerá un cuadro de diálogo de confirmación con la pregunta **"¿Está seguro que desea activar?"**.
5. Confirma la acción haciendo clic en **"Sí, activar"**.
6. La propiedad será marcado como inactivo y quedará disponible solo para lectura.
7. Aparecerá un mensaje de confirmación indicando que la propiedad ha sido activado correctamente.
![Docs Version Dropdown](./img/Activar-propiedades.gif)
<img src="" width="500" height="auto" />

### Inactivación de Propidades
1. Accede a la sección `Configurador` > `Propiedades`.
2. Busca la Propiedad que deseas inactivar en la lista.
3. Haz clic en el ícono de inactivar (👁️‍🗨️) ubicado en la columna de acciones.
4. Aparecerá un cuadro de diálogo de confirmación con la pregunta **"¿Está seguro que desea Inactivar?"**.
5. Confirma la acción haciendo clic en **"Sí, inactivar"**.
6. La propiedad será marcado como inactivo y quedará disponible solo para lectura.
7. Aparecerá un mensaje de confirmación indicando que la propiedad ha sido inactivado correctamente.

![Docs Version Dropdown](./img/ina.gif)

:::success  Importante
No se permitira inactivar una propiedad que se encuentre vinculado a un proceso activo 

:::
 
### Conclusión
La correcta gestión de propiedades dentro de MaxPoint es clave para mantener un sistema organizado y seguro. Siguiendo esta guía, los usuarios podrán administrar propiedades de manera eficiente, asegurando que los datos sean gestionados correctamente cuenten con la autenticación adecuada. 