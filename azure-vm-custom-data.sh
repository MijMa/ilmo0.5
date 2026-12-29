#!/bin/bash
# First-boot setup for the Ilmo test VM on Azure. Paste it into the VM wizard:
# Advanced -> Custom data. Azure runs it once, as root, on the first start.
# Never put passwords or keys here: custom data can be read from the VM's settings.

# The admin username chosen on the wizard's Basics tab
VM_USER="YOUR_USERNAME"

# 4 GB swap file, because vite build and the stack's start can exceed the VM's 1 GB of RAM
fallocate -l 4G /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab

# Cap Docker logs at 3 x 10 MB per container
mkdir -p /etc/docker
cat > /etc/docker/daemon.json <<'EOF'
{"log-driver": "json-file", "log-opts": {"max-size": "10m", "max-file": "3"}}
EOF

# Docker and the Compose plugin, then let the admin user run docker without sudo
curl -fsSL https://get.docker.com | sh
usermod -aG docker "$VM_USER"
