# Minikube

Minikube is a tool that runs a single-node Kubernetes cluster locally on your machine.

## Why Minikube is Needed

- **Local Development**: Allows developers to test Kubernetes applications locally without needing a cloud cluster
- **Learning Environment**: Perfect for learning Kubernetes concepts and experimenting with configurations
- **Cost Effective**: No cloud costs for development and testing
- **Fast Iteration**: Quick setup and teardown of clusters for testing different configurations
- **Offline Development**: Work with Kubernetes even without internet connectivity

## Key Features

- Supports multiple container runtimes (Docker, containerd, CRI-O)
- Add-ons for common Kubernetes features (dashboard, ingress, etc.)
- Multiple hypervisor support (VirtualBox, VMware, Hyper-V, KVM)
- Easy cluster management with simple CLI commands

## Common Commands

```bash
# Start minikube cluster
minikube start

# Check cluster status
minikube status

# Get cluster info
kubectl cluster-info

# Stop the cluster
minikube stop

# Delete the cluster
minikube delete

# Access Kubernetes dashboard
minikube dashboard

# Get minikube IP
minikube ip

# SSH into minikube VM
minikube ssh
```

Minikube makes Kubernetes accessible for local development and learning.