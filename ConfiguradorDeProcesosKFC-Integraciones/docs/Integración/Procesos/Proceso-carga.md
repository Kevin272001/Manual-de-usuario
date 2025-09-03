---
sidebar_position: 3
title: Creación de un proceso carga
---

## Creación de un Proceso de Carga

Sigue estos pasos para crear un proceso de carga en el sistema.

1. Ingresar al Configurador de Procesos  
    - Accede al sistema y dirígete a la sección de **Procesos**.  
    - Selecciona la opción **"Crear Nuevo Proceso"**.  
2. Seleccionar el Tipo de Proceso  
    - En el campo **"Tipo de Proceso"**, elige **Carga**.  

3. Ingresar el Nombre del Proceso  
    - En el campo **"Nombre del Proceso"**, ingresa un nombre representativo.  
    - **Ejemplo:** "Carga de datos de clientes".  

4. Seleccionar la Configuración Recomendada  
    - En la opción **"¿Proceder con la configuración recomendada?"**, elige **"Sí"** o **"No"**, según lo requerido.  

5. Elegir el Método de Consumo  
    - Selecciona uno de los siguientes métodos:  
        - **POST**  
        - **UPDATE**  
        - **DELETEGE**  
        - **GET**  
            - **Ejemplo:** Si deseas enviar datos, selecciona **POST**.  

6. Seleccionar una Conexión Existente  
    - En el campo **"Conexión"**, elige una conexión previamente configurada en el sistema.  

7. Configurar el Caché  
    - En la opción **"¿Guardar datos en caché?"**, selecciona **"Sí"** o **"No"**, según los requerimientos del proceso.  

8. Definir si se Retorna una Respuesta  
    - En el campo **"¿Retornar respuesta?"**, selecciona **"Sí"** o **"No"**, según corresponda.  

9. Revisar la Entidad Seleccionada  
    - Antes de continuar, verifica que la **Entidad** elegida sea la correcta.  

10. Completar la Configuración de la Propiedad  

    - **Llenar el campo "ToName"**  
        - Indica el nombre del destino donde se cargarán los datos.  

    - **Agregar una nueva Propiedad**  
        - Haz clic en **"Agregar Propiedad"**.  

    **Llenar los campos de la Propiedad**  
    - **fromName**: Nombre del campo de origen.  
    - **fromType**: Tipo de dato del campo de origen.  
    - **toName**: Nombre del campo de destino.  
    - **toType**: Tipo de dato del campo de destino.  
    - **hasUuids**: Indica si se usará un identificador único (**Sí** o **No**).  
    - **defaultValue**: Valor por defecto (si aplica).  
    - **isPrimaryKey**: **Debe estar marcada** (si no, el proceso no se podrá crear).  

11. Guardar el Proceso  
- Una vez completados todos los campos, haz clic en **"Guardar Configuración"**.  
- Si todo está correcto, aparecerá un mensaje de confirmación:  

  > **"Creado correctamente"**  
![Docs Version Dropdown](./img/creacioón_carga.gif)

:::tip Nota
- **Todos los campos son obligatorios**, excepto `defaultValue`.  
- **El campo "isPrimaryKey" debe estar marcado**, de lo contrario, no se permitirá la creación del proceso.  
- **Revisar la entidad antes de guardar** para evitar errores.  
- **Si algún campo no está configurado correctamente**, el sistema podría mostrar un mensaje de error.  
::: 

---
##  Creación de un Proceso de Carga (Configuración No Recomendada)

Cuando eliges **No** en la opción "¿Proceder con la configuración recomendada?", solo necesitas completar los siguientes campos:

1. Ingresar al Configurador de Procesos  
    - Accede al sistema y dirígete a la sección de **Procesos**.  
    - Selecciona la opción **"Crear Nuevo Proceso"**.  

2. Seleccionar el Tipo de Proceso  
    - En el campo **"Tipo de Proceso"**, elige **Carga**.  

3. Ingresar el Nombre del Proceso  
    - En el campo **"Nombre del Proceso"**, ingresa un nombre representativo.  

4. Seleccionar la Configuración Recomendada  
    - En la opción **"¿Proceder con la configuración recomendada?"**, elige **"No"**.  

5. Ingresar el Script de Carga  
    - En el campo **"Script"**, ingresa el código o consulta personalizada para cargar los datos.  

6. Agregar una Descripción (Opcional)  
    - Si lo deseas, ingresa una breve descripción del proceso en el campo **"Descripción"**.  

7. Guardar el Proceso  
    - Haz clic en **"Guardar Configuración"**.  
    - Si todo está correcto, aparecerá un mensaje de confirmación:  

  > **"Creado correctamente"** 
  ![Docs Version Dropdown](./img/carga_NO.gif)  

:::tip Nota
- **Todos los campos son obligatorios,** excepto la descripción.
- **El script debe estar bien estructurado** para evitar errores en la extracción.
- **Si algún campo no está configurado correctamente**, el sistema podría mostrar un mensaje de error.
::: 