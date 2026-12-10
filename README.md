# Node.js Demo App – CI/CD Pipeline Using GitHub Actions

## 1. Project Overview

This project demonstrates how to automate the testing, building, and publishing of a Node.js web application using a CI/CD pipeline.

GitHub Actions automatically runs the pipeline whenever code is pushed to the `main` branch. After successful testing, Docker builds a container image and pushes it to Docker Hub.

## 2. Technologies Used

- Node.js – Backend application
- HTML, CSS, JavaScript – Frontend
- Docker – Containerization
- Docker Hub – Docker image registry
- GitHub – Source code management
- GitHub Actions – CI/CD automation

## 3. Project Structure

```text
nodejs-demo-app/
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── app.js
├── Dockerfile
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 4. How the CI/CD Pipeline Works

The pipeline follows these steps:

1. Developer pushes code to the GitHub `main` branch.
2. GitHub Actions automatically triggers the workflow.
3. The Node.js application is tested.
4. If testing succeeds, Docker builds the image.
5. GitHub Actions logs in to Docker Hub using repository secrets.
6. The Docker image is pushed to Docker Hub.

## 5. Docker Hub Repository

Docker Hub username: `yogendrarn`

Docker image:

```text
yogendrarn/nodejs-demo-app:latest
```

Docker Hub URL:

https://hub.docker.com/r/yogendrarn/nodejs-demo-app

## 6. GitHub Secrets

The following repository secrets are configured to securely authenticate with Docker Hub:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

Sensitive credentials are stored in GitHub Secrets and are not included in the source code.

## 7. Run the Application Locally

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Start the application:

```bash
npm start
```

Open the application:

```text
http://localhost:3000
```

## 8. Run Using Docker

Build the Docker image:

```bash
docker build -t nodejs-demo-app .
```

Run the container:

```bash
docker run -d -p 3000:3000 --name nodejs-container nodejs-demo-app
```

Open:

```text
http://localhost:3000
```

## 9. CI/CD Pipeline Results

The GitHub Actions workflow was executed successfully.

- Test Node.js Application – SUCCESS
- Build and Push Docker Image – SUCCESS

Both jobs completed successfully, confirming that automated testing, Docker image building, and Docker Hub publishing are working.

## 10. Conclusion

This project demonstrates the implementation of a CI/CD pipeline using GitHub Actions, Node.js, and Docker.

It automates application testing, Docker image creation, and image publishing to Docker Hub whenever code is pushed to the main branch.