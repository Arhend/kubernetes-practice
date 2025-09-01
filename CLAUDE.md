# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

### Development
- `pnpm start` - Start the Express application in production mode
- `pnpm run dev` - Start the application with nodemon for development (auto-restart on changes)

### Docker
- `sudo docker build -t my-k8s-app:v1 .` - Build Docker image
- `sudo docker run -p 3000:3000 my-k8s-app:v1` - Run containerized application locally

### Kubernetes with Minikube
- `minikube start` - Start local Kubernetes cluster
- `eval $(minikube docker-env)` - Configure shell to use Minikube's Docker daemon
- `docker build -t my-k8s-app:v1 .` - Build image in Minikube context
- `kubectl apply -f kubernetes/deployment.yaml` - Deploy application to Kubernetes
- `kubectl get pods` - Check deployment status
- `minikube service webapp` - Access the application through Minikube

### Kubernetes Management
- `kubectl delete -f kubernetes/deployment.yaml` - Remove deployment
- `minikube stop` - Stop the cluster
- `minikube delete` - Delete the cluster completely
- `minikube status` - Check cluster status

## Architecture

This is a Kubernetes practice repository containing:

**Application**: Simple Express.js web server (`app.js`) that:
- Serves on port 3000 (configurable via PORT env var)
- Displays visit counter and hostname
- Uses in-memory state (resets on restart)

**Containerization**: Dockerfile using Node 18 Alpine with pnpm package manager

**Kubernetes Resources** (`kubernetes/deployment.yaml`):
- Deployment with 3 replicas running the containerized app
- Service exposing the app on port 80 (maps to container port 3000)
- Uses image `my-k8s-app:v1`

**Documentation** (`docs/`):
- `docker.md` - Docker build and run commands
- `kubernetes.md` - Complete deployment workflow for both local (Minikube) and cloud clusters
- `minikube.md` - Minikube concepts and common commands

The workflow involves building the Docker image locally in Minikube's Docker environment, then deploying via kubectl. The application is accessed through `minikube service webapp` rather than port forwarding.