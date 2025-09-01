# Run the Deployment

**Prerequisites**: You need a running Kubernetes cluster.

## Local Development with Minikube

1. **Start Minikube:**
```bash
minikube start
```

2. **Build image in Minikube:**
```bash
eval $(minikube docker-env)
docker build -t my-k8s-app:latest .
```

3. **Deploy to Kubernetes:**
```bash
kubectl apply -f kubernetes/deployment.yaml
```

4. **Check if it's running:**
```bash
kubectl get pods
```

5. **Access your app:**
```bash
minikube service webapp
```
*Note: This command will spit out a for the browser and you navigate to the app via the url*

## Cloud Clusters

For cloud clusters, first configure kubectl:
- **AWS EKS**: `aws eks update-kubeconfig --region <region> --name <cluster-name>`
- **Google GKE**: `gcloud container clusters get-credentials <cluster-name> --zone <zone>`
- **Azure AKS**: `az aks get-credentials --resource-group <group> --name <cluster-name>`

Then push your image to a registry and deploy:
```bash
docker tag my-k8s-app:v1 <your-registry>/my-k8s-app:v1
docker push <your-registry>/my-k8s-app:v1
kubectl apply -f webapp-deployment.yaml
```

## Updating Your Application

To redeploy after making code changes:
```bash
eval $(minikube docker-env)
docker build -t my-k8s-app:latest .
kubectl rollout restart deployment/webapp
```

*Note: No need to take down containers manually. `kubectl rollout restart` gracefully replaces containers with zero downtime.*

## Clean Up

To nuke the namespace
```
kubectl delete -f kubernetes/deployment.yaml
```
