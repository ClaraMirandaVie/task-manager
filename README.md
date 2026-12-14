# Task Manager

### Organizing everyday productivity.

A full-stack mobile task management application developed during the Technical Diploma in Web Systems Development at SENAC.

The project combines mobile development, REST API integration, relational database management and interactive interface design.

---

## Features

- Create tasks with titles and descriptions.
- Display tasks in a dynamic list.
- Mark tasks as completed or pending.
- Delete existing tasks.
- Store task information in a MySQL database.
- Validate required input fields.
- Display loading indicators and error messages.
- Animated interface elements.
- Automatic task list refresh.

A dedicated task details screen also includes editing and deletion functionality, with navigation integration pending.

---

## Technologies

![JavaScript](https://img.shields.io/badge/JavaScript-222222?style=flat-square&logo=javascript&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-222222?style=flat-square&logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-222222?style=flat-square&logo=expo&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-222222?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-222222?style=flat-square&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-222222?style=flat-square&logo=mysql&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-222222?style=flat-square&logo=axios&logoColor=white)
![Styled Components](https://img.shields.io/badge/Styled_Components-222222?style=flat-square&logo=styledcomponents&logoColor=white)

### Additional Libraries

- React Navigation
- Expo Linear Gradient
- MySQL2
- CORS

---

## Application Screens

| Screen | Purpose |
|:---|:---|
| HomeScreen | Task listing, completion status and deletion |
| AddTaskScreen | Task creation and input validation |
| TaskDetailScreen | Task details and editing interface |

---

## Architecture

The application follows a client-server architecture.

    React Native Application
              |
           Axios
              |
        REST API / HTTP
              |
      Node.js + Express
              |
            MySQL

### Frontend

The mobile interface is built with React Native and uses React Navigation for screen navigation.

Styled Components and Expo Linear Gradient provide custom styling, gradient backgrounds and interactive interface elements.

### Backend

The backend is developed with Node.js and Express, providing REST API endpoints for task management.

### API Integration

Axios handles communication between the mobile application and the backend server.

### Database

MySQL provides persistent storage for task information, including completion status and creation timestamps.

---

## REST API

| Method | Endpoint | Description |
|:---|:---|:---|
| GET | /tarefas | Retrieve all tasks |
| GET | /tarefas/:id | Retrieve a specific task |
| POST | /tarefas | Create a new task |
| PUT | /tarefas/:id | Update an existing task |
| DELETE | /tarefas/:id | Delete a task |

The API implements CRUD operations using parameterized SQL queries.

---

## Database Schema

Database: gerenciador_tarefas

Table: tarefas

| Field | Data Type | Description |
|:---|:---|:---|
| id | INT | Auto-increment primary key |
| titulo | VARCHAR(255) | Required task title |
| descricao | TEXT | Optional task description |
| concluida | BOOLEAN | Task completion status |
| criada_em | TIMESTAMP | Task creation date |

---

## Project Structure

    task-manager/
    ├── recuperação-tecnico/
    │   ├── back/
    │   │   └── server.js
    │   ├── screens/
    │   │   ├── AddTaskScreen.js
    │   │   ├── HomeScreen.js
    │   │   └── TaskDetailScreen.js
    │   ├── App.js
    │   ├── api.js
    │   └── sql.sql
    └── README.md

---

## Local Configuration

The project requires a React Native and Expo development environment, a Node.js backend and a local MySQL database.

### Database

Execute the sql.sql file in MySQL to create the database and its required table.

### Backend

The Express server is configured to run on port 3000.

Database connection settings must be configured according to the local development environment.

### Frontend

Configure the API address using an environment variable:

    EXPO_PUBLIC_API_URL=http://YOUR_LOCAL_IP:3000

Use the appropriate network address when testing on a physical mobile device.

---

## User Interface

The application features a dark visual identity with gradient backgrounds, purple accents and visual feedback for completed tasks.

| Element | Color |
|:---|:---|
| Dark Background | #0F2027 |
| Gradient | #203A43 |
| Gradient | #2C5364 |
| Primary Accent | #7F5AF0 |
| Completed Tasks | #2EC4B6 |
| Delete Actions | #EF476F |

---

## Learning Objectives

- Full-stack mobile development.
- React Native and component-based architecture.
- REST API development and integration.
- CRUD operations.
- Relational database management.
- Asynchronous JavaScript programming.
- State management using React Hooks.
- Input validation and error handling.
- Interface styling and animations.
- Client-server architecture.

---

## Project Status

Academic project and learning archive.

Potential improvements include completing task detail navigation, restoring dependency configuration and moving database credentials to environment variables.

---

## Academic Context

Developed as part of the Technical Diploma in Web Systems Development at SENAC.

