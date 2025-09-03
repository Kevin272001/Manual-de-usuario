---
title: Catálogo
sidebar_position: 4
---

# Catálogo

Los catálogos tienen una estructura jerárquica **padre-hijo**, lo que significa que primero se deben crear los catálogos principales antes de agregar sus registros dependientes. Esto facilita una administración más flexible y organizada de la información.

## 🛠️ Organización del Catálogo  

- Los catálogos se organizan en una jerarquía padre-hijo.  
- Primero, se deben crear los catálogos principales (padres).  
- Luego, se pueden agregar los registros dependientes (hijos).  

## 📌 Catálogos Padre  

Los catálogos padre funcionan como categorías principales dentro del sistema.  

Para identificar un catálogo padre:  
- No debe estar vinculado a otro catálogo.  
- Se define como una categoría principal dentro de la jerarquía.  

## 📌 Catálogos Hijo  

Los catálogos hijos dependen de un catálogo padre y permiten una mejor organización de los datos.  

Para identificar un catálogo hijo:  
- Debe estar asociado a un catálogo padre.  
- No puede existir de manera independiente.  

---

## 📝 Creación de un Catálogo  

### 📂 Crear un Catálogo Padre  

1. **Ingresar el Código**  
   - Debe ser único y no repetirse en otros catálogos.  

2. **Asignar un Nombre**  
   - Es obligatorio y no puede repetirse.  

3. **Definir el Valor**  
   - Información adicional que se quiera asociar al catálogo.  

4. **(Opcional) Agregar una Descripción**  
   - Para detallar mejor su uso.  

5. **Definir si es un Catálogo Padre**  
   - Seleccionar **"Sí"** si será un catálogo principal.  

6. **Guardar el Catálogo**  
   - Hacer clic en **"Guardar"** para completar la creación.  

![Docs Version Dropdown](./img/crearCP.gif)

### 📂 Crear un Catálogo Hijo  

1. **Ingresar el Código**  
   - Debe ser único y no repetirse en otros catálogos.  

2. **Asignar un Nombre**  
   - Es obligatorio y no puede repetirse.  

3. **Definir el Valor**  
   - Información adicional que se quiera asociar al catálogo.  

4. **(Opcional) Agregar una Descripción**  
   - Para detallar mejor su uso.  

5. **Definir si es un Catálogo Padre**  
   - Seleccionar **"No"**, ya que este catálogo será un hijo.  

6. **Seleccionar el Catálogo Padre**  
   - Elegir de la lista el catálogo padre al que estará asociado.  

7. **Guardar el Catálogo**  
   - Hacer clic en **"Guardar"** para completar la creación.  

![Docs Version Dropdown](./img/crearCH.gif)

#  Activar o Inactivar Catálogos  

## ✅ Activar un Catálogo  

1. **Buscar el catálogo** en la lista de registros.  
2. **Verificar que esté inactivo.**  
3. **Seleccionar la opción de Activar.**  
4. **Confirmar la activación.**  
5. **El catálogo estará disponible nuevamente.**  

---

## ❌ Inactivar un Catálogo  

1. **Buscar el catálogo** en la lista de registros.  
2. **Seleccionar la opción de Inactivar.**  
3. **Si el catálogo tiene elementos hijos, el sistema mostrará una advertencia.**  
4. **Confirmar la inactivación.**  
5. **El catálogo quedará inactivo y no podrá ser seleccionado en nuevos registros.**  

[Docs Version Dropdown](./img/estadoC.gif)

