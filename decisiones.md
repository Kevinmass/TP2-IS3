Información del Proyecto

Nombre del Proyecto: API-Buenas_Vibras
Descripción: API REST que proporciona frases motivacionales desde una base de datos, con funcionalidad para obtener frases aleatorias y agregar nuevas frases
Plataforma: Azure DevOps
URL del Proyecto: https://dev.azure.com/MASSHOLDER-OPS/API-Buenas-Vibras


Decisiones Metodológicas
Metodología Ágil Elegida: Agile
Justificación:

Flexibilidad: Agile nos permite adaptarnos rápidamente a cambios en los requisitos del proyecto, especialmente importante en el desarrollo de APIs donde los endpoints pueden evolucionar
Entregas incrementales: Podemos entregar funcionalidades de la API de forma progresiva (primero lectura de frases, luego creación)
Colaboración: Facilita la comunicación entre el equipo de desarrollo y stakeholders
Simplicidad: Para un proyecto de tamaño medio como una API, Agile ofrece la estructura necesaria sin la complejidad de frameworks más pesados como SAFe

Alternativas consideradas y descartadas:

Scrum: Muy estructurado para el tamaño del equipo y proyecto
Kanban: Falta de estructura de sprints que necesitábamos para el TP


Estructura de Equipos
Configuración de Teams
Teams creados:

Default Team: Equipo principal del proyecto
Dev Team: Equipo específico de desarrollo

Justificación:

Separación de responsabilidades: El Default Team maneja la gestión del proyecto y el Dev Team se enfoca en tareas técnicas
Escalabilidad: Esta estructura permite agregar más equipos especializados en el futuro (QA, DevOps, etc.)
Claridad: Facilita la asignación de work items según la naturaleza de la tarea


Work Items

Epic Principal

Título: API de frases motivacionales
Descripción: Proveer un servicio que entregue frases motivacionales y permita la carga de nuevas

User Stories Implementadas
1. Frase motivacional aleatoria

Descripción: Como usuario de la aplicación, quiero obtener una frase motivacional aleatoria para que la app muestre inspiración cada vez que la solicite
Tasks asociadas:

Persistencia BD: Implementar persistencia sobre la base de datos PostgreSQL para que en caso de caída de servicio no se pierdan los datos
Endpoint GET: Implementar endpoint GET que devuelva una lista de frases en formato JSON



2. Crear y guardar nuevas frases

Descripción: Como usuario de la aplicación, quiero poder crear y guardar nuevas frases motivacionales para ampliar la colección disponible de la base de datos
Tasks asociadas:

Endpoint POST: Implementar endpoint POST y que guarde una nueva fila en la tabla frases la base de datos
Manejo de respuestas: Añadir lógica de manejo de respuestas (400 para errores de validación, 201 para creación exitosa)



3. Ver todas las frases

Descripción: Como usuario de la aplicación, quiero poder ver todas las frases motivacionales en una lista
Tasks asociadas:

Ordenación por fecha: Permitir la opción de ordenar las frases por fecha de creación o por orden alfabético
Endpoint GET all: Implementar un endpoint que traiga todas las frases para mostrarlas todas juntas



Justificación de la estructura:

Epic como contenedor: Representa la funcionalidad completa de la API, permitiendo visión macro del proyecto
User Stories orientadas a valor: Cada historia representa valor entregable al usuario final
Tasks granulares: Dividen el trabajo técnico en unidades manejables de 4-8 horas
Bugs separados: Permiten tracking específico de correcciones sin interferir con nuevas funcionalidades


Configuración Técnica
Base de Datos

Motor: PostgreSQL
Justificación: Robustez, confiabilidad y soporte completo para ACID, ideal para persistencia de datos críticos

Endpoints Implementados

GET /frases - Obtener frase aleatoria
POST /frases - Crear nueva frase
GET /frases/all - Obtener todas las frases

Códigos de Respuesta HTTP

200: Consulta exitosa
201: Creación exitosa
400: Error de validación
500: Error interno del servidor

Bugs Documentados
Bug 1: Fallo al llamar traer frase - devolución de la misma frase

Steps to reproduce:

Insertar 3 frases distintas en la BD
Llamar a la función 10 veces
Resultado observado: Misma frase cada vez


Prioridad: Alta (afecta funcionalidad core)

Bug 2: POST falla con 500 al enviar la frase a la BD

Steps to reproduce:

Escribir en el campo determinado la frase motivacional
Hacer click enviar
Resultado observado: Fallo en la carga de la frase


Prioridad: Alta (bloquea funcionalidad de escritura)


Configuración de Sprint
Sprint Configuration

Duración: 2 semanas
Objetivos:

Sprint 1: Configuración base y endpoints de lectura
Sprint 2: Funcionalidad de escritura y refinamiento



Justificación:

2 semanas: Balance óptimo entre frecuencia de entrega y tiempo suficiente para completar funcionalidades
Scope manageable: Permite completar 2-3 User Stories por sprint
Feedback regular: Facilita revisiones y ajustes tempranos
