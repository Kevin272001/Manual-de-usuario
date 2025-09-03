---
sidebar_position: 4
---
## Introducción

Esta sección describe la gestión de conexiones dentro de la plataforma **MaxPoint**. Aquí puedes realizar conexión con los servidores adapatadores y repositorios  antes creados para finalamente armar  una conexión a una fuente de datos ya sea para extraer  informacion y almacenar informacion en el proceso de carga . Tambien tienes las funcionalidaders de  visualizar, administrar y crear conexiones.
## Lista de Conexiones  

En esta sección, se muestra la lista de conexiones creadas en el sistema. Cada registro incluye información clave sobre la conexión, como su código, nombre, servidor, adaptador, repositorio, estado y acciones disponibles.  

---

##  Filtros de Búsqueda  

Las conexiones se pueden identificar y filtrar según los siguientes criterios:  

| 🏷️ **Criterio de Filtro**  | ℹ️ **Descripción** |
|----------------------------|--------------------|
| 🔢 **Código**               | Cada conexión tiene un código único, comenzando con la letra "C" seguida de un número secuencial (Ejemplo: C001). |
| 📝 **Nombre**               | Nombre asignado a la conexión por el usuario. |
| 🌐 **Servidor**             | URL o dirección del servidor al que se conecta. |
| ⚙️ **Adaptador**            | Tipo de base de datos o servicio al que se conecta, como **SQL Server**, **MariaDB**, o **MongoDB**. |
| 📂 **Repositorio**          | Repositorio o base de datos asociada a la conexión. |
| 🔄 **Estado**               | Estado actual de la conexión, ya sea **Activo** o **Inactivo**. |

---

##  Acciones Disponibles  

Cada conexión tiene opciones dentro de la columna **"Acciones"**:  

- ✏️ **Editar**: Permite modificar la configuración de la conexión.  
- 👁️ **Ver Detalles**: Muestra información detallada de la conexión.  

---

## Editar Conexión  

La opción de **Editar** permite modificar los datos de la conexión, como el nombre, servidor, adaptador y repositorio.  

###  Pasos para Editar una Conexión:  

1. Hacer clic en el ícono de **editar** (✏️) en la fila correspondiente.  
2. Realizar los cambios necesarios en los campos disponibles.  
3. Guardar los cambios.  

Al finalizar, aparecerá un mensaje de confirmación:  
✅ *Actualizado correctamente.*  

---



## Acceso a la sección de Conexiones

Para acceder a la gestión de conexiones:

1. En el menú lateral, dirígete a **CONFIGURADOR**.
2. Dentro de **Integración**, selecciona **Conexión**.
3. Haz clic en **Conexiones** para ver la lista de conexiones existentes.

## Funcionalidades

### Buscar una conexión

En la parte superior de la lista de conexiones, hay un campo de búsqueda que permite filtrar conexiones y buscar unicamente solo por su nombre.

![Docs Version Dropdown](./img/BUSCAR-CONEXION.gif)
<img src="" width="500" height="auto" />

### Crear una nueva conexión

1. En el menú lateral izquierdo accede a la sección `Configurador` > `Conexion`> `Conexiones`.
2. Dentro de la pantalla de conexiones, haz clic en Crear conexión.
3. Ingresar la Información de la Conexión

**Nombre**: Ingresa un nombre representativo para la conexión.

**Servidor**: Selecciona un servidor disponible desde la lista desplegable.

**Adaptador**:

- Haz clic en el campo Adaptador.

- Se desplegará una lista de adaptadores disponibles.

- Utiliza la barra de búsqueda si necesitas encontrar uno específico.

- Selecciona el adaptador adecuado.

**Repositorio**:

- Haz clic en el campo Repositorio.

- Se desplegará una lista de repositorios disponibles.

- Utiliza la barra de búsqueda si necesitas encontrar uno específico.

- Selecciona el repositorio adecuado.

- Descripción (opcional): Puedes agregar una descripción breve de la conexión.

5. Guardar la Conexión

- Una vez ingresados todos los datos, haz clic en el botón Guardar conexión.

- Si falta algún dato obligatorio, se marcará en rojo y deberá ser completado antes de guardar.

4. Confirmación

Si la conexión se crea correctamente, recibirás un mensaje de confirmación.

La conexión ahora estará disponible en la lista de conexiones.

![Docs Version Dropdown](./img/Crear-conexion.gif)
<img src="" width="500" height="auto" />

### Editar una conexión

1. Accede a la sección `Configurador` > `Conexion`> `Conexiones`.
2. Busca la conexion que deseas editar en la lista.
3. Haz clic en el ícono de editar (✏️) ubicado en la columna de acciones.
4. Se abrirá la pantalla de edición con la información actual de la conexion .
5. Modifica los datos necesarios, como el nombre, servidor, adaptador , repositorio y descripcion .
6. Revisa la información actualizada y haz clic en **"Actualizar Conexion "** para guardar los cambios.
7. Aparecerá un mensaje de confirmación indicando que los cambios han sido guardados exitosamente.

![Docs Version Dropdown](./img/editar-cone.gif)
<img src="" width="500" height="auto" />

## Activación de conexiones 
1. Accede a la sección `Configurador` > `Conexion`> `Conexiones`.
2. Buscar la conexion que deseas Activar en la lista.
3. Haz clic en el ícono de activar (👁️‍🗨️) ubicado en la columna de acciones.
4. Aparecerá un cuadro de diálogo de confirmación con la pregunta **"¿Está seguro que desea activar?"**.
5. Confirma la acción haciendo clic en **"Sí, activar"**.
6. La conexion será marcado como inactivo y quedará disponible solo para lectura.
7. Aparecerá un mensaje de confirmación indicando que la Conexion ha sido activado correctamente.

![Docs Version Dropdown](./img/activar-conexion.gif)
<img src="" width="500" height="auto" />

### Inactivación de conexiones
1. Accede a la sección `Configurador` > `Conexion`> `Conexiones`.
2. Busca la Propiedad que deseas inactivar en la lista.
3. Haz clic en el ícono de inactivar (👁️‍🗨️) ubicado en la columna de acciones.
4. Aparecerá un cuadro de diálogo de confirmación con la pregunta **"¿Está seguro que desea Inactivar?"**.
5. Confirma la acción haciendo clic en **"Sí, inactivar"**.
6. La Conexion será marcado como inactivo y quedará disponible solo para lectura.
7. Aparecerá un mensaje de confirmación indicando que la Conexion ha sido inactivado correctamente.
:::important
No puede  inactivar una conexion vinculada a un proceso
:::

![Docs Version Dropdown](./img/inactivar-conexion.gif)
<img src="" width="500" height="auto" />

## Conclusión

La gestión de conexiones permite administrar de forma eficiente los enlaces entre servidores y bases de datos dentro de la plataforma **MaxPoint**, asegurando un control adecuado de la integración de datos.