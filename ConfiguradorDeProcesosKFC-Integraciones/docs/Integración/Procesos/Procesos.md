---
sidebar_position: 1
---
# Procesos

## Introducción

El módulo de **Administración de Procesos** en MaxPoint permite gestionar de manera eficiente los procesos operativos del sistema. Los usuarios pueden crear, editar, visualizar y administrar el estado de los procesos según sus necesidades.

:::info Nota Importante
El usuario debe contar con los permisos necesarios para realizar acciones dentro de este módulo.
:::

# 🔍 Filtros de Búsqueda  

Para facilitar la gestión y localización de procesos, el sistema permite aplicar filtros dinámicos.  

## 📋 Criterios de Filtrado  

- **Nombre** 🏷️  
  El nombre del proceso es definido por el usuario y permite su rápida identificación dentro del sistema.  

Estos filtros ayudan a encontrar los procesos de manera más eficiente y precisa.  

# 📋 Lista de Procesos  

En esta sección se muestran los procesos creados en el sistema. Cada proceso incluye información clave para su identificación y gestión.  

## 🔍 Campos de los Procesos  

Cada proceso cuenta con los siguientes campos:  

- **Código** 🆔  
  - Identificador único del proceso, generado automáticamente.  
  - Es un código alfanumérico de hasta **10 caracteres**.  

- **Nombre** 🏷️  
  - Definido por el usuario al momento de la creación.  
  - Permite una identificación rápida del proceso dentro del sistema.  

- **Tipo de Proceso** 🔄  
  - 📥 **Extracción**: Procesos que recuperan datos de diversas fuentes.  
  - 🏗️ **Carga**: Procesos encargados de almacenar datos en un destino específico.  
  - 🔄 **Transformación**: Procesos que modifican o estructuran los datos.  

- **Conexión** 🔗  
  - Indica la base de datos o API asociada al proceso.  
  - Asegura un correcto enlace entre las fuentes de datos.  

- **Estado** 📌  
  - 🟢 **Activo**: El proceso está en funcionamiento.  
  - 🔴 **Inactivo**: El proceso ha sido deshabilitado.  

Esta lista permite gestionar y supervisar todos los procesos dentro del sistema de manera eficiente.  

:::tip Filtrado Rápido
Utiliza la barra de búsqueda para localizar procesos específicos por su nombre o código.
:::

![Docs Version Dropdown](./img/1.%20filtroP.gif)

# Acciones disponibles
Cada proceso tiene opciones dentro de la columna "Acciones", permitiendo gestionar su configuración y estado de manera sencilla e intuitiva.

### ✏️ Editar un Proceso

La opción Editar permite modificar la información de un proceso para ajustarla según las necesidades del usuario.

🔹 **Pasos para editar un proceso:**

1. Seleccionar el proceso a modificar en la lista.
2. Hacer clic en el botón de Editar 📝 dentro de la columna de acciones.
3. Modificar los campos necesarios según el tipo de proceso:

    Para **CARGA y EXTRACCIÓN**:

    * 🏷️ Nombre del Proceso
    * 🔄 Tipo de Proceso: **CARGA, EXTRACCIÓN**
    * ⚙️ ¿Proceder con la configuración recomendada?: **Sí o No**
    * 🔁 Métodos de Consumo
    * 🔗 Conexión con la base de datos o API
    * 📂 Entidad
    * 💾 Guardar Datos en Caché: **Sí o No**
    * 📤 Retornar Respuesta: **Sí o No**
    * 📝 Descripción (Opcional) 

    Para **TRANSFORMACIÓN**:

    * 🔄 Tipo de Proceso: TRANSFORMACIÓN
    * 🔄 Transformaciones: **Lista de operaciones a realizar**
    * 🏷️ Nombre del Proceso
    * 💾 Guardar Datos en Caché: **Sí o No**
    * 📤 Retornar Respuesta: **Sí o No**
    * 📝 Descripción (Opcional)
4. Guardar cambios y confirmar la edición.
5. Aparecerá un mensaje de **"Actualizado correctamente"** ✅.

![Docs Version Dropdown](./img/2.%20Editar.gif)

:::tip Nota
Solo se pueden editar procesos previamente creados y registrados.
:::

### 👁️ Visualizar un Proceso

La opción Visualizar permite ver en detalle la configuración de un proceso sin modificar su información.

🔹 **Pasos para visualizar un proceso:**

1. Ubicar el proceso que se desea revisar en la lista.
2. Hacer clic en el botón de Visualizar 👁️ dentro de la columna de acciones.
3. Se abrirá una nueva pantalla con los siguientes detalles:

    Para **CARGA y EXTRACCIÓN**:
    * 📌 Código del proceso
    * 🏷️ Nombre del Proceso
    * 🔄 Tipo de Proceso
    * ⚙️ ¿Proceder con la configuración recomendada?: **Sí o No**
    * 🔁 Métodos de Consumo
    * 🔗 Conexión con la base de datos o API
    * 📂 Entidad
    * 💾 Guardar Datos en Caché: **Sí o No**
    * 📤 Retornar Respuesta: **Sí o No**
    * 📝 Descripción (Opcional)

    Para **TRANSFORMACIÓN**:

    * 🔄 Tipo de Proceso: TRANSFORMACIÓN
    * 🔄 Transformaciones: **Lista de operaciones aplicadas**
    * 🏷️ Nombre del Proceso
    * 💾 Guardar Datos en Caché: **Sí o No**
    * 📤 Retornar Respuesta: **Sí o No**
    * 📝 Descripción (Opcional)

4. Cerrar la vista cuando se haya terminado de revisar la información.

![Docs Version Dropdown](./img/3.visualizarP.gif)

## Cambiar el Estado de un Proceso

Los procesos pueden alternar entre Activo e Inactivo según su uso.

🔹 **Pasos para cambiar el estado de un proceso:**

1. Ubicar el proceso en la lista.
2. Hacer clic en el botón de Activar/Inactivar 👁️‍🗨️ dentro de la columna de acciones.

    Aparecerá un mensaje de confirmación:
        **¿Está seguro de cambiar el estado de este proceso?**

3. Confirmar la acción, dando click en el botón de **Sí, inactivar** ✅.

El estado del proceso cambiará y se mostrará un mensaje de actualización exitosa.

![Docs Version Dropdown](./img/4.inactivar.gif)

:::caution Advertencia
No es posible inactivar un registro que se encuentra vinculado a una integración.
:::

---

## Conclusión

El módulo de **Administración de Procesos** en MaxPoint proporciona una interfaz robusta para gestionar procesos, ofreciendo opciones de creación, edición, visualización y administración de estados. Su diseño intuitivo y validaciones garantizan flexibilidad y control, adaptándose a las necesidades específicas de los usuarios.




