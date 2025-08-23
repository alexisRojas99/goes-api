Sección 3: Bonus (Opcional)
3.1 – Diseño de Base de Datos
Diseña una base de datos para una aplicación de gestión de proyectos. Cada proyecto tiene múltiples tareas, cada tarea puede estar asignada a varios usuarios. Muestra las tablas y relaciones clave.

DDL

```SQL
CREATE  TABLE "public".users (
	id                   serial  NOT NULL  ,
	email                varchar  NOT NULL  ,
	first_name           varchar(100)  NOT NULL  ,
	last_name            varchar(100)  NOT NULL  ,
	username             varchar(100)  NOT NULL  ,
	"password"           varchar  NOT NULL  ,
	created_at           timestamptz DEFAULT CURRENT_TIMESTAMP NOT NULL  ,
	CONSTRAINT pk_users PRIMARY KEY ( id ),
	CONSTRAINT unq_users UNIQUE ( email ) ,
	CONSTRAINT unq_users_0 UNIQUE ( username )
 );

CREATE  TABLE "public".projects (
	id                   serial  NOT NULL  ,
	name                 text  NOT NULL  ,
	description          text    ,
	owner_id             integer  NOT NULL  ,
	created_at           timestamptz DEFAULT CURRENT_TIMESTAMP NOT NULL  ,
	CONSTRAINT pk_projects PRIMARY KEY ( id )
 );

CREATE  TABLE "public".tasks (
	id                   serial  NOT NULL  ,
	project_id           integer  NOT NULL  ,
	title                text  NOT NULL  ,
	description          text    ,
	status               text  NOT NULL  ,
	priority             text  NOT NULL  ,
	due_date             date  NOT NULL  ,
	created_by           integer  NOT NULL  ,
	created_at           timestamptz DEFAULT CURRENT_TIMESTAMP NOT NULL  ,
	updated_at           timestamptz DEFAULT CURRENT_TIMESTAMP NOT NULL  ,
	CONSTRAINT pk_tasks PRIMARY KEY ( id )
 );

CREATE  TABLE "public".project_memberships (
	project_id           integer  NOT NULL  ,
	user_id              integer  NOT NULL  ,
	"role"               text  NOT NULL  ,
	created_at           timestamptz DEFAULT CURRENT_TIMESTAMP NOT NULL  ,
	CONSTRAINT pk_project_memberships PRIMARY KEY ( project_id, user_id )
 );

CREATE  TABLE "public".task_assignments (
	task_id              integer  NOT NULL  ,
	user_id              integer  NOT NULL  ,
	assigned_at          timestamptz DEFAULT CURRENT_TIMESTAMP NOT NULL  ,
	CONSTRAINT pk_task_assignments PRIMARY KEY ( task_id, user_id )
 );

ALTER TABLE "public".project_memberships ADD CONSTRAINT fk_project_memberships FOREIGN KEY ( project_id ) REFERENCES "public".projects( id ) ON DELETE CASCADE;

ALTER TABLE "public".project_memberships ADD CONSTRAINT fk_project_memberships_users FOREIGN KEY ( user_id ) REFERENCES "public".users( id ) ON DELETE CASCADE;

ALTER TABLE "public".projects ADD CONSTRAINT fk_projects_users FOREIGN KEY ( owner_id ) REFERENCES "public".users( id ) ON DELETE RESTRICT;

ALTER TABLE "public".task_assignments ADD CONSTRAINT fk_task_assignments_tasks FOREIGN KEY ( task_id ) REFERENCES "public".tasks( id ) ON DELETE CASCADE;

ALTER TABLE "public".task_assignments ADD CONSTRAINT fk_task_assignments_users FOREIGN KEY ( user_id ) REFERENCES "public".users( id ) ON DELETE CASCADE;

ALTER TABLE "public".tasks ADD CONSTRAINT fk_tasks_users FOREIGN KEY ( created_by ) REFERENCES "public".users( id ) ON DELETE RESTRICT;

ALTER TABLE "public".tasks ADD CONSTRAINT fk_tasks_projects FOREIGN KEY ( project_id ) REFERENCES "public".projects( id ) ON DELETE CASCADE;

```
