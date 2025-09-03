---
sidebar_position: 1
---

#  Creación de un Proceso de Extracción  

Para configurar un proceso de extracción, completa los siguientes campos:  

1. Ingresar al Configurador de Procesos  
    - Accede al sistema y dirígete a la sección de **Procesos**.  
    - Selecciona la opción **"Crear Nuevo Proceso"**.  

2. Seleccionar el Tipo de Proceso  
    - En el campo **"Tipo de Proceso"**, elige **Extracción**.  

3. Ingresar el Nombre del Proceso  
    - En el campo **"Nombre del Proceso"**, ingresa un nombre representativo.  

4. Seleccionar la Configuración Recomendada  
    - En la opción **"¿Proceder con la configuración recomendada?"**, elige **"Sí"**.  

5. Elegir el Método de Consumo  
    - Selecciona uno de los siguientes métodos:  
        - **POST**  
        - **UPDATE**  
        - **DELETEGE**  
        - **GET**  
            - **Ejemplo:** Si deseas obtener datos, selecciona **GET**.  

6. Seleccionar una Conexión Existente  
    - En el campo **"Conexión"**, elige una conexión previamente configurada en el sistema.  

7. Configurar el Caché  
    - En la opción **"¿Guardar datos en caché?"**, selecciona **"Sí"** o **"No"**, según los requerimientos del proceso.

8. Definir si se Retorna una Respuesta  
    - En el campo **"¿Retornar respuesta?"**, selecciona **"Sí"** o **"No"**, según corresponda.  

9. Agregar una Descripción (Opcional)  
    - Si lo deseas, ingresa una breve descripción del proceso en el campo **"Descripción"**.  

10. Revisar la Entidad Elegida  
    - Antes de guardar, verifica que la entidad seleccionada sea la correcta.  

11. Guardar el Proceso  
    - Haz clic en **"Guardar Configuración"**.  
    - Si todo está correcto, aparecerá un mensaje de confirmación:  

  > **"Creado correctamente"**  
---
![Docs Version Dropdown](./img/5.creaciónE.gif)

:::tip Nota
- **Todos los campos son obligatorios**, excepto la descripción.  
- **Revisa la entidad antes de guardar** para evitar errores.  
- **Si algún campo no está configurado correctamente**, el sistema podría mostrar un mensaje de error.
::: 

---

##  Creación de un Proceso de Extracción (Configuración Personalizada)

Sigue estos pasos para crear un proceso de extracción cuando **NO** se usa la configuración recomendada.

1. Ingresar al Configurador de Procesos  
    - Accede al sistema y dirígete a la sección de **Procesos**.  
    - Selecciona la opción **"Crear Nuevo Proceso"**.  
2. Seleccionar el Tipo de Proceso  
    - En el campo **"Tipo de Proceso"**, elige **Extracción**.  

3. Ingresar el Nombre del Proceso  
    - En el campo **"Nombre del Proceso"**, ingresa un nombre representativo.  

4. Seleccionar la Configuración Recomendada  
    - En la opción **"¿Proceder con la configuración recomendada?"**, elige **"No"**.  

5. Ingresar el Script de Extracción  
    - En el campo **"Script"**, ingresa el código o consulta personalizada para extraer los datos.  

6. Agregar una Descripción (Opcional)  
    - Si lo deseas, ingresa una breve descripción del proceso en el campo **"Descripción"**.  

7. Guardar el Proceso  
    - Haz clic en **"Guardar Configuración"**.  
    - Si todo está correcto, aparecerá un mensaje de confirmación:  

  > **"Creado correctamente"**   
  ![Docs Version Dropdown](./img/6.creacionNO.gif)

:::tip Nota
- **Todos los campos son obligatorios,** excepto la descripción.
- **El script debe estar bien estructurado** para evitar errores en la extracción.
- **Si algún campo no está configurado correctamente**, el sistema podría mostrar un mensaje de error.
::: 