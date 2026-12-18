# SGAIR-08 --- Sistema de Gestión de Activos de Información y Riesgos

Sistema web de gestión, planificación y documentación técnica del
proyecto **SGAIR-08**, desarrollado en el contexto de la asignatura
**TI3062 --- Evaluación 4** de Ingeniería en Informática.

  Información                 Detalle
  --------------------------- ---------------------------------------------------
  Proyecto                    SGAIR-08 --- Lista 08
  Caso empresarial            DCV Registros S.A. (caso académico)
  Institución                 INACAP
  Asignatura                  TI3062 --- Evaluación 4
  Plataforma de publicación   Cloudflare Pages
  Infraestructura cloud       Amazon Web Services (AWS)
  Marco de referencia         NIST SP 800-53 Rev. 5
  Repositorio                 [Castill0-X/08](https://github.com/Castill0-X/08)
  Aplicación empresarial      [SGAIR-08](http://100.30.49.233)

## 1. Contexto de la empresa

DCV Registros S.A. se utiliza como caso de referencia académico para el
desarrollo de una solución orientada a la gestión de activos de
información y riesgos de seguridad.

El proyecto considera la necesidad de mantener identificados los
activos, analizar los riesgos que pueden afectarlos, asociar controles
de seguridad y registrar incidentes y actividades relevantes para
facilitar su seguimiento.

## 2. Problemática

La gestión de activos de información y riesgos requiere mantener datos
relacionados y trazables. Cuando estos antecedentes se encuentran
dispersos o no cuentan con un mecanismo centralizado, se dificulta su
actualización, consulta y seguimiento.

Entre las necesidades abordadas por SGAIR-08 se consideran:

-   Mantener un inventario de activos de información.
-   Identificar y evaluar riesgos asociados a los activos.
-   Relacionar riesgos con controles de seguridad.
-   Registrar y realizar seguimiento de incidentes.
-   Administrar usuarios y permisos según roles.
-   Mantener registros de auditoría de las operaciones relevantes.
-   Documentar la infraestructura y las validaciones técnicas del
    proyecto.

## 3. Objetivos del proyecto

### Objetivo general

Diseñar, implementar y documentar una solución para gestionar activos de
información, riesgos, controles e incidentes de seguridad, incorporando
control de acceso por roles, auditoría y una infraestructura segmentada
en AWS.

### Objetivos específicos

-   Implementar una aplicación web para centralizar la gestión de
    activos, riesgos, controles e incidentes.
-   Organizar la infraestructura mediante una VPC con subred pública y
    privada.
-   Mantener la base de datos en una instancia separada de la capa web.
-   Aplicar autenticación y autorización mediante roles.
-   Registrar eventos relevantes en el módulo de auditoría.
-   Documentar controles de seguridad tomando como referencia NIST SP
    800-53 Rev. 5.
-   Planificar y registrar pruebas, evidencias, riesgos y tareas de la
    evaluación.
-   Generar documentación del proyecto a partir de los datos
    registrados.

## 4. Solución desarrollada

El proyecto considera dos aplicaciones web independientes y
complementarias.

### Portal de gestión del proyecto --- SGAIR-08 Pages

Este repositorio contiene el portal estático de planificación y
documentación de la Evaluación 4, publicado mediante Cloudflare Pages.

Sus módulos permiten organizar y documentar:

-   Resumen e indicadores de avance.
-   Identificación, contexto y alcance del proyecto.
-   Participantes y responsabilidades.
-   Hitos, tareas y dependencias.
-   Requerimientos funcionales y no funcionales.
-   Comparación de proveedores cloud.
-   Riesgos del proyecto.
-   Controles de seguridad con referencia NIST.
-   Pruebas de validación.
-   Evidencias y bitácora.
-   Gobierno TI.
-   Importación y exportación de datos JSON.
-   Generación de un informe PDF desde la información registrada.

El portal utiliza almacenamiento local del navegador (`localStorage`).
Por este motivo, los cambios realizados en un navegador no se
sincronizan automáticamente con otros dispositivos. Se recomienda
exportar periódicamente el archivo JSON y mantener una copia de
respaldo.

### Aplicación empresarial --- SGAIR-08

La aplicación empresarial se encuentra desplegada en AWS y permite
gestionar información operativa de seguridad.

Incluye los siguientes módulos:

-   Dashboard.
-   Activos.
-   Riesgos.
-   Controles.
-   Incidentes.
-   Usuarios.
-   Auditoría.
-   Informes PDF.

La aplicación utiliza PHP y MySQL. Su acceso a los módulos se encuentra
protegido mediante autenticación y permisos asociados a roles.

## 5. Arquitectura de infraestructura

La infraestructura del sistema empresarial se implementa en AWS mediante
una VPC con separación entre la capa web y la base de datos.

  Componente                  Configuración
  --------------------------- -----------------------------------
  Región AWS                  us-east-1
  VPC                         VPC-08 --- 10.8.0.0/16
  Subred pública              SUBNET-PUBLICA-08 --- 10.8.1.0/24
  Subred privada              SUBNET-PRIVADA-08 --- 10.8.2.0/24
  Servidor web                WEB-08 --- 10.8.1.126
  Elastic IP web              100.30.49.233
  Servidor de base de datos   BD-08 --- 10.8.2.87
  Motor de base de datos      MySQL
  Base de datos               ti3062-08
  Servidor web                Ubuntu, Apache y PHP

WEB-08 aloja la aplicación empresarial y se comunica con BD-08 mediante
la red privada. La instancia de base de datos no dispone de dirección
IPv4 pública. Las reglas de Security Groups restringen el acceso a los
servicios de base de datos desde el servidor web.

La instancia WEB-08 también proporciona salida de red a BD-08 mediante
reglas de enrutamiento y NAT configuradas para el laboratorio.

La arquitectura descrita corresponde a la configuración del proyecto; su
estado debe contrastarse con las evidencias y verificaciones realizadas
en AWS.

## 6. Controles de seguridad

La solución incorpora medidas de seguridad en las capas de
infraestructura, sistema operativo, red y aplicación. Entre los
elementos documentados se encuentran:

-   Segmentación de red mediante VPC y subredes.
-   Restricción del acceso a MySQL mediante Security Groups.
-   Autenticación de usuarios en la aplicación.
-   Almacenamiento de contraseñas mediante hash bcrypt.
-   Regeneración del identificador de sesión al iniciar sesión.
-   Control de acceso basado en roles.
-   Restricción del acceso administrativo a la gestión de usuarios.
-   Registro de eventos en el módulo de auditoría.
-   Acceso SSH mediante llaves ED25519.
-   Deshabilitación del inicio de sesión SSH directo como root.
-   Configuración de autenticación y endurecimiento SSH.
-   Cifrado de un volumen o archivo de respaldo mediante LUKS en el
    laboratorio.

La documentación del proyecto utiliza NIST SP 800-53 Rev. 5 como marco
de referencia. La existencia de una medida en el diseño no implica por
sí sola que su eficacia haya sido validada; las pruebas y evidencias
deben respaldar el estado informado.

## 7. Tecnologías utilizadas

### Portal de gestión

-   HTML5
-   CSS3
-   JavaScript
-   Bootstrap 5
-   Bootstrap Icons
-   JSON
-   jsPDF
-   Cloudflare Pages
-   Git y GitHub

### Aplicación empresarial

-   PHP
-   MySQL
-   Apache
-   Ubuntu Server
-   phpMyAdmin

### Infraestructura y seguridad

-   Amazon EC2
-   Amazon VPC
-   Elastic IP
-   Security Groups
-   Ubuntu Server
-   OpenSSH
-   Llaves ED25519
-   LUKS
-   iptables y NAT

## 8. Evaluación de proveedores cloud

El proyecto contempla la comparación de alternativas de servicios cloud,
considerando aspectos como:

-   Servicios de cómputo y almacenamiento.
-   Redes y segmentación.
-   Seguridad e identidad.
-   Disponibilidad.
-   Costos estimados.
-   Beneficios, limitaciones y riesgos.
-   Correspondencia con los requerimientos del proyecto.

AWS fue utilizado para desplegar la infraestructura de la aplicación
empresarial. Las alternativas y sus resultados comparativos deben
consultarse en el módulo de comparación cloud del portal.

## 9. Instrucciones de uso

### Publicación en Cloudflare Pages

1.  Descomprimir el paquete del portal.
2.  Cargar el contenido del directorio del sitio en Cloudflare Pages.
3.  Utilizar `None` como framework preset.
4.  Mantener vacío el comando de compilación.
5.  Configurar el directorio de salida como la carpeta que contiene
    `index.html`.
6.  Ejecutar el despliegue y verificar la URL asignada por Cloudflare.

### Uso del portal

1.  Abrir el sitio publicado en Cloudflare Pages.
2.  Navegar por los módulos desde el menú lateral.
3.  Revisar y actualizar los registros del proyecto.
4.  Registrar hitos, tareas, requerimientos, riesgos, controles, pruebas
    y evidencias.
5.  Utilizar la opción de exportación para descargar una copia JSON.
6.  Utilizar la opción de importación para restaurar datos desde un JSON
    compatible.
7.  Generar el informe PDF desde la plataforma.

### Aplicación empresarial

La aplicación SGAIR-08 se consulta en:

`http://100.30.49.233`

El acceso a sus módulos requiere iniciar sesión con una cuenta
habilitada.

## 10. Persistencia y protección de datos

El archivo inicial de datos del portal se encuentra en:

`data/proyecto-08.json`

El portal conserva los cambios en el almacenamiento local del navegador.
La exportación JSON permite respaldar los datos y trasladarlos
manualmente a otro navegador o equipo mediante la función de
importación.

El repositorio público no debe contener:

-   Contraseñas ni credenciales.
-   Llaves privadas SSH.
-   Secretos MFA o códigos de recuperación.
-   Tokens de AWS.
-   Archivos `.env` con información sensible.
-   Credenciales de base de datos.
-   Evidencias que expongan información privada.

La aplicación empresarial y el portal de gestión son sistemas
independientes. El portal no requiere que las instancias AWS estén
encendidas para consultar la información que conserva localmente;
tampoco obtiene automáticamente el estado en tiempo real de AWS o de la
base de datos empresarial.

## 11. Alcance académico

SGAIR-08 fue desarrollado como parte de la Evaluación 4 de la asignatura
TI3062 de Ingeniería en Informática en INACAP.

DCV Registros S.A. corresponde al caso de referencia académico. Las
configuraciones de infraestructura, funcionalidades de la aplicación y
resultados de pruebas deben respaldarse con las evidencias obtenidas
durante la implementación y validación.

## 12. Autor y repositorio

**Proyecto:** SGAIR-08 --- Lista 08\
**Carrera:** Ingeniería en Informática\
**Institución:** INACAP\
**Asignatura:** TI3062 --- Evaluación 4

**Repositorio GitHub:** <https://github.com/Castill0-X/08>

------------------------------------------------------------------------

**SGAIR-08 --- Gestión de activos de información y riesgos**\
*Documentación académica del proyecto TI3062.*
