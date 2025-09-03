---
sidebar_position: 4
---

# Administración de Entidades en MaxPoint

## Introducción

MaxPoint permite administrar entidades a través de una interfaz intuitiva. En esta guía, se explica cómo visualizar, editar y crear nuevas entidades dentro del sistema.
 
## Lista de Entidades
## Funcionalidades

### Acceder a la Lista de Entidades

Para acceder a la lista de Entidades MaxPoint, sigue estos pasos:

1. Inicia sesión en la plataforma Entidades con tus credenciales.
2. En el menú principal, navega a `Configurador` > `Conexion` > `Entidades`.
3. Se mostrará la lista de entidades registrados en el sistema.
4. Utiliza el campo de búsqueda  ubicado en la parte superior de la lista , si debes buscar una entidad especifica.

Al acceder al módulo de **Entidades**, se presenta una tabla con la siguiente información:

- **Código**: Identificador único de la entidad.
- **Repositorio**: Ubicación donde se almacena la entidad.
- **Nombre**: Nombre asignado a la entidad.
- **Tipo**: Clasificación de la entidad.
- **Estado**: Estado actual de la entidad.
- **Acciones**: Opciones para visualizar o editar.

![Docs Version Dropdown](./img/ListaE.gif)

:::tip Filtrado Rápido
Se puede utilizar la barra de búsqueda para encontrar entidades específicas , si debes buscar una entidad hazlo unicamente solo por el  **nombre**
:::

## Creación de una Entidad
Para agregar una nueva entidad:

1. Hacer clic en el botón **"Crear entidad"**.
2. Completar los siguientes campos:
   - **Repositorio**: Seleccionar el repositorio.
   - **Nombre de la entidad**: Ingresar un nombre significativo.
   - **Tipo**: Definir el tipo de entidad.
3. Presionar **"Guardar"** para confirmar la creación.

:::caution Precaución
Una vez creada, la entidad no pueden existir un registro con  el mismo nombre
:::

![Docs Version Dropdown](./img/crear-entitades.gif)

## Edición de una Entidad
Para modificar una entidad existente:

1. Ubicar la entidad en la tabla y hacer clic en el ícono de **editar** ✏️.
2. Modificar los campos deseados.
3. Hacer clic en **"Guardar"** para actualizar los datos.

![Docs Version Dropdown](./img/editar-entidades.gif)
<img src="" width="500" height="auto" />
:::caution Precaución
No se permite registrar duplicados con el mismo nombre de base de datos, puerto y usuario.
:::

## Activación de  entidades 
1. Accede a la sección `Configurador` > `Integracion `> `Entidades`.
2. Busca ela Entidad que deseas Activar en la lista.
3. Haz clic en el ícono de activar (👁️‍🗨️) ubicado en la columna de acciones.
4. Aparecerá un cuadro de diálogo de confirmación con la pregunta **"¿Está seguro que desea activar?"**.
5. Confirma la acción haciendo clic en **"Sí, activar"**.
6. La Entidad será marcado como inactivo y quedará disponible solo para lectura.
7. Aparecerá un mensaje de confirmación indicando que la propiedad ha sido activado correctamente.

![Docs Version Dropdown](./img/activar-entidades.gif)
<img src="" width="500" height="auto" />

### Inactivación de Entidades 
1. Accede a la sección `Configurador` > `Integracion `> `Entidades`.
2. Busca la Entidad  que deseas inactivar en la lista.
3. Haz clic en el ícono de inactivar (👁️‍🗨️) ubicado en la columna de acciones.
4. Aparecerá un cuadro de diálogo de confirmación con la pregunta **"¿Está seguro que desea Inactivar?"**.
5. Confirma la acción haciendo clic en **"Sí, inactivar"**.
6. La entidad será marcado como inactivo y quedará disponible solo para lectura.
7. Aparecerá un mensaje de confirmación indicando que la propiedad ha sido inactivado correctamente.

![Docs Version Dropdown](./img/entidad-activar.gif)

:::caution Precaución
No se puede inactivar una propiedad vinculada a un proceso
:::
## Conclusión
El módulo de entidades en MaxPoint permite una gestión eficiente y estructurada de las entidades dentro del sistema. Con estas herramientas, los usuarios pueden administrar y actualizar datos de manera sencilla y segura.