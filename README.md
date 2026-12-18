# SGAIR-08 — Sistema de Gestión de Activos de Información y Riesgos

Sistema web de gestión, planificación y documentación técnica de un proyecto de seguridad de la información, desarrollado en el contexto de la asignatura TI3062 de Ingeniería en Informática.

| Información | Detalle |
|---|---|
| Autor | Eduardo Castillo |
| Institución | INACAP |
| Carrera | Ingeniería en Informática |
| Asignatura | TI3062 |
| Proyecto | 08 — SGAIR-08 |
| Plataforma cloud | Cloudflare Pages |
| Infraestructura empresarial | Amazon Web Services (AWS) |
| Marco de seguridad | NIST SP 800-53 Rev. 5 |
| Aplicación empresarial | http://100.30.49.233 |
| Repositorio empresarial | https://github.com/Castill0-X/08 |

## 1. Contexto de la empresa

DCV Registros S.A. corresponde al caso empresarial de referencia académico. SGAIR-08 aborda la necesidad de organizar y mantener trazabilidad sobre activos de información, riesgos, controles de seguridad e incidentes.

El proyecto considera una solución para centralizar el inventario de activos, el análisis de riesgos, la asociación de controles, el registro de incidentes y la consulta de eventos de auditoría.

## 2. Problemática

La gestión de activos y riesgos requiere mantener información relacionada, actualizada y trazable. La ausencia de un sistema centralizado dificulta el seguimiento de los activos, el análisis de riesgos, la aplicación de controles y la revisión de incidentes.

Esta situación genera necesidades relacionadas con:

- Identificación y clasificación de activos de información.
- Registro y seguimiento de riesgos.
- Asociación de controles de seguridad.
- Gestión de incidentes.
- Administración de usuarios y permisos.
- Trazabilidad de operaciones y auditoría.
- Protección, respaldo y recuperación de información.

## 3. Objetivos del proyecto

### Objetivo general

Diseñar, implementar y documentar una solución para gestionar activos de información, riesgos, controles e incidentes de seguridad, incorporando control de acceso por roles, auditoría y una infraestructura segmentada en AWS.

### Objetivos específicos

- Centralizar la información mediante una aplicación web.
- Implementar infraestructura cloud segmentada en subredes públicas y privadas.
- Restringir el acceso a la base de datos mediante controles de red y mínimo privilegio.
- Implementar mecanismos de autenticación, autorización y auditoría.
- Documentar controles alineados con NIST SP 800-53 Rev. 5.
- Evaluar alternativas de proveedores cloud considerando seguridad, disponibilidad y costos.
- Validar controles mediante pruebas técnicas y evidencias.
- Generar documentación técnica desde los datos del proyecto.

## 4. Solución desarrollada

El proyecto está compuesto por dos aplicaciones independientes y complementarias.

### SGAIR-08 Pages

Portal web destinado a la gestión, planificación, seguimiento y documentación técnica de la Evaluación 4.

Sus principales funcionalidades son:

- Panel de indicadores y avance del proyecto.
- Consulta de participantes y roles de referencia reutilizados desde SGAIR-08 (sin crear cuentas ni autenticar usuarios).
- Gestión de hitos, tareas, responsables y dependencias.
- Contexto empresarial, problemática y alcance.
- Gestión de requerimientos funcionales y no funcionales.
- Comparación de proveedores cloud.
- Gestión de controles NIST SP 800-53 Rev. 5.
- Visualización de la topología de red.
- Inventario documental de recursos AWS.
- Bitácora de implementación.
- Gestión de evidencias técnicas.
- Pruebas de validación P1–P8.
- Gestión de hallazgos y riesgos.
- Análisis de confidencialidad, integridad y disponibilidad.
- Gobierno TI y trazabilidad.
- Importación y exportación de datos JSON.
- Generación dinámica del informe técnico en PDF.

El portal está preparado para publicarse mediante Cloudflare Pages.

### Aplicación empresarial SGAIR-08

Aplicación web desarrollada para resolver la problemática de gestión de activos y riesgos de DCV Registros S.A., desplegada sobre infraestructura AWS.

Permite centralizar la gestión de:

- Activos de información.
- Riesgos.
- Controles de seguridad.
- Incidentes.
- Usuarios y roles.
- Auditoría e informes PDF.

La aplicación empresarial utiliza PHP y MySQL en instancias EC2 separadas.

## 5. Arquitectura de infraestructura

La infraestructura se implementa en AWS mediante una VPC personalizada, con separación entre la capa web y la capa de datos.

| Componente | Configuración |
|---|---|
| Región | us-east-1 |
| VPC | VPC-08 — 10.8.0.0/16 |
| Subred pública | SUBNET-PUBLICA-08 — 10.8.1.0/24 |
| Subred privada | SUBNET-PRIVADA-08 — 10.8.2.0/24 |
| Servidor web | WEB-08 — 10.8.1.126 |
| Elastic IP | 100.30.49.233 |
| Servidor de base de datos | BD-08 — 10.8.2.87 |
| Motor de base de datos | MySQL |
| Base de datos | ti3062-08 |
| Seguridad de red | Security Groups |

WEB-08 aloja la aplicación empresarial y se comunica con BD-08 mediante la red privada. La instancia de base de datos no dispone de IPv4 pública. Los Security Groups restringen el acceso a MySQL desde SG-WEB-08. La salida de BD-08 utiliza WEB-08 como NAT según la configuración documentada.

## 6. Controles de seguridad

La solución considera controles técnicos en las capas de identidad, red, aplicación e infraestructura cloud.

Entre las medidas implementadas o documentadas se incluyen:

- Segmentación de red mediante subredes públicas y privadas.
- Security Groups bajo el principio de mínimo privilegio.
- Base de datos MySQL escuchando en la IP privada de BD-08.
- Control de acceso basado en roles.
- Autenticación de usuarios y contraseñas almacenadas mediante bcrypt.
- Regeneración del identificador de sesión.
- Cookies de sesión HttpOnly y SameSite.
- Restricción de acceso directo a módulos sin autenticación.
- Autenticación SSH mediante llaves ED25519.
- Restricción del inicio de sesión SSH directo como root.
- Cifrado LUKS aplicado en el laboratorio a un volumen o archivo de respaldo.
- Registro de eventos en el módulo de auditoría.

Los controles parciales o pendientes se mantienen identificados como tales. No se consideran verificados sin evidencia técnica suficiente.

## 7. Tecnologías utilizadas

### Desarrollo web y gestión del proyecto

- HTML5
- CSS3
- JavaScript
- JSON
- localStorage
- Cloudflare Pages
- jsPDF y jsPDF-AutoTable
- Git y GitHub

### Aplicación empresarial SGAIR-08

- PHP
- Apache
- MySQL
- phpMyAdmin

### Infraestructura cloud

- Amazon EC2
- Amazon VPC
- Elastic IP
- Security Groups
- Ubuntu Server

### Seguridad y administración

- OpenSSH
- Llaves ED25519
- LUKS
- iptables
- NAT

## 8. Evaluación de proveedores cloud

El proyecto contempla un análisis comparativo entre Amazon Web Services (AWS) y Microsoft Azure, considerando:

- Servicios equivalentes de cómputo y almacenamiento.
- Capacidades de seguridad e identidad.
- Redes y segmentación.
- Disponibilidad.
- Costos estimados.
- Beneficios y limitaciones.
- Riesgos asociados.
- Cumplimiento de los requerimientos del proyecto.

AWS fue utilizado para implementar la infraestructura empresarial. Los costos de Azure deben presentarse como estimaciones referenciales, con fecha y condiciones de consulta.

## 9. Instrucciones de uso

1. Publicar el contenido de este repositorio mediante Cloudflare Pages.
2. Seleccionar `None` como framework preset.
3. Mantener vacío el comando de compilación.
4. Configurar como directorio de salida la carpeta que contiene `index.html`.
5. Acceder al portal publicado y consultar los módulos desde el menú lateral.
6. Registrar y actualizar hitos, tareas, requerimientos, riesgos, controles, pruebas y evidencias.
7. Exportar los datos desde el módulo correspondiente para respaldarlos.
8. Importar un archivo JSON compatible para restaurar los datos.
9. Generar el documento técnico desde el módulo Informe PDF.

Los cambios se conservan localmente en el navegador mediante localStorage. La exportación JSON permite respaldar los registros y trasladarlos manualmente a otro equipo.

## 10. Persistencia y protección de datos

El archivo inicial del proyecto se encuentra disponible en:

`data/proyecto-08.json`

El archivo JSON permite restaurar los datos iniciales y sirve como estructura de intercambio para la información registrada en el portal.

Por motivos de seguridad, el repositorio público no debe contener:

- Credenciales de acceso.
- Llaves privadas SSH.
- Secretos de autenticación multifactor.
- Códigos de recuperación.
- Tokens de AWS.
- Contraseñas de base de datos.
- Archivos `.env` con secretos.
- Evidencias que contengan información sensible.

El inventario AWS del portal es documental y refleja la información incorporada al proyecto. No consulta en tiempo real la API de AWS ni utiliza credenciales en el navegador. El portal y la aplicación empresarial son sistemas independientes. Los nombres, correos e identificadores de Administrador, Auditor y Seguridad se muestran únicamente como participantes de referencia; no se crean cuentas nuevas, no se almacenan contraseñas y no se realiza autenticación desde Cloudflare Pages.

## 11. Alcance académico

Este proyecto fue desarrollado con fines académicos como parte de la Evaluación 4 de la asignatura TI3062 de Ingeniería en Informática en INACAP.

DCV Registros S.A. corresponde al caso de referencia académico. La infraestructura, las aplicaciones, las configuraciones de seguridad y las pruebas técnicas deben respaldarse con las evidencias obtenidas durante la implementación y validación.

## Autor

Eduardo Castillo  
Estudiante de Ingeniería en Informática  
INACAP — Chile.

GitHub: https://github.com/Castill0-X/08
