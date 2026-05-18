# Multi-Tier Dockerized Application

Built by **Abdelrahman Ali** (Software Engineer / ITI Scholar)

This repository contains a fully dockerized Full-Stack application featuring an HTML/JS frontend, a Node.js backend, and a MariaDB database.

## Architecture & Infrastructure
- **Frontend**: Serves the UI dashboard on port `8080` using an `httpd:2.4-alpine` container.
- **Backend**: Built with Node.js/Express, running on port `5000` inside a custom container.
- **Database**: Uses `mariadb:10.11` to persist user messages via a Docker volume.
- **Networks**: Two isolated bridge networks (`frontend_net` and `backend_net`) to secure database access.

## Docker Hub Image
The backend image has been built and pushed to Docker Hub:
- **Image Link**: `abdelrahmanali2000/docker-task-backend:v1`

## How to Run
Simply clone the repository and run the following command in the root folder:
```bash
docker compose up -d
