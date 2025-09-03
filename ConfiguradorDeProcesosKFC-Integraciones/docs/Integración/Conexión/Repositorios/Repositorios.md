---
sidebar_position: 3
---
# Repositorios

## Introducción

 Este módulo permite la gestión de repositorios utilizados en las integraciones del sistema, proporcionando opciones para listar, crear, editar e inactivar repositorios. Estos repositorios te permitiran a futuro
 armar la conexion a una fuente de datos pude ser de origen o de destino.

## Funcionalidades

### Acceder a la Lista de Repositorios

Para acceder a la lista de repositorios en MaxPoint, sigue estos pasos:

1. Inicia sesión en la plataforma MaxPoint con tus credenciales.
2. En el menú principal, navega a `Configurador` > `Integración` > `Repositorios`.
3. Se mostrará la lista de repositorios registrados en el sistema.
4. Utiliza el campo de búsqueda  ubicado en la parte superior de la lista.Si debes buscar un repositorio hazlo unicamente solo por el  **nombre**. 

Cada repositorio cuenta con la siguiente información:

- **Código**: Identificador único del repositorio.
- **Base de datos**: Nombre del repositorio.
- **Puerto**: Número de puerto de conexión.
- **Usuario**: Usuario con acceso al repositorio.
- **Estado**: Indica si el repositorio está activo o inactivo.
- **Acciones**: Opciones para editar  y cambiar estado.

![Docs Version Dropdown](./img/lista-repo.gif)

### Creación de Repositorio

Para agregar un nuevo repositorio, debes seguir estos pasos:

1. Accede a la sección `Configurador` > `Integración` > `Repositorios`.
2. Haz clic en el botón **"Crear repositorio"** ubicado en la parte superior derecha de la pantalla.
3. Se abrirá una pantalla de configuración donde debes ingresar los siguientes datos:
   - **Nombre del repositorio**: Escribe un nombre descriptivo para el repositorio.
   - **Usuario**: Especifica el usuario con acceso al repositorio.
   - **Contraseña**: Ingresa la contraseña de acceso al repositorio.
   - **Puerto**: Número de puerto de conexión, si aplica.
   - **Tipo de autenticación**: Selecciona el método de autenticación utilizado.
4. Una vez completados los campos, revisa la información ingresada.
5. Haz clic en el botón **"Guardar"** para registrar el nuevo repositorio en la base de datos.
6. Si la operación es exitosa, aparecerá un mensaje de confirmación y el nuevo repositorio se agregará a la lista de repositorios.

![Docs Version Dropdown](./img/crearr-rrepo.gif)

:::important
No se permite registrar duplicados con el mismo nombre de bases de datos , puerto y usuario .
:::

### Edición de Repositorio

Para modificar la información de un repositorio existente, sigue estos pasos:

1. Accede a la sección `Configurador` > `Integración` > `Repositorios`.
2. Busca el repositorio que deseas editar en la lista.
3. Haz clic en el ícono de editar (✏️) ubicado en la columna de acciones.
4. Se abrirá la pantalla de edición con la información actual del repositorio.
5. Modifica los datos necesarios, como el nombre, usuario, contraseña, puerto o tipo de autenticación del repositorio.
6. Revisa la información actualizada y haz clic en **"Actualizar"** para guardar los cambios.
7. Aparecerá un mensaje de confirmación indicando que los cambios han sido guardados exitosamente.

![Docs Version Dropdown](./img/editar-repo.gif)

:::tip
 No se puede  poner el mismo nombre de un repositorio existente
:::

 
### Activación de Repositorio
1. Accede a la sección `Configurador` > `Conexion` > `Repositorios`.
2. Busca el repositorio que deseas Activar en la lista.
3. Haz clic en el ícono de activar (👁️‍🗨️) ubicado en la columna de acciones.
4. Aparecerá un cuadro de diálogo de confirmación con la pregunta **"¿Está seguro que desea activar?"**.
5. Confirma la acción haciendo clic en **"Sí, activar"**.
6. El repositorio será marcado como inactivo y quedará disponible solo para lectura.
7. Aparecerá un mensaje de confirmación indicando que el repositorio ha sido activado correctamente.

![Docs Version Dropdown](./img/activar-repo.gif)

### Inactivación de Repositorio

Si un repositorio ya no está en uso y debe ser inactivado, sigue estos pasos:

1. Accede a la sección `Configurador` > `Integración` > `Repositorios`.
2. Busca el repositorio que deseas inactivar en la lista.
3. Haz clic en el ícono de inactivar (👁️‍🗨️) ubicado en la columna de acciones.
4. Aparecerá un cuadro de diálogo de confirmación con la pregunta **"¿Está seguro que desea inactivar?"**.
5. Confirma la acción haciendo clic en **"Sí, inactivar"**.
6. El repositorio será marcado como inactivo y quedará disponible solo para lectura.
7. Aparecerá un mensaje de confirmación indicando que el repositorio ha sido inactivado correctamente.

![Docs Version Dropdown](./img/inactivaR-repo.gif)

:::important
No se puede inactivar un registro cuando ya se encuentre vinculado a una conexion y/o entidad .
:::

## Conclusión

El módulo de repositorios  proporciona una interfaz intuitiva para la administración de repositorios dentro del sistema, permitiendo la gestión eficiente de su ciclo de vida, desde la creación hasta la inactivación.
