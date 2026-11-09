# Guide de Configuration : vLLM pour l'Inférence VLM

Ce guide détaille les étapes pour déployer le moteur d'inférence vLLM afin de répondre aux besoins de l'analyse d'images par IA du projet.

## 1. Prérequis Système
* **OS :** Linux (Ubuntu recommandé) avec support Docker.
* **GPU :** NVIDIA RTX (série 40xx recommandée) avec **NVIDIA Container Toolkit** installé.
* **Drivers :** Drivers NVIDIA récents installés sur l'hôte.

## 2. Déploiement via Docker
Le déploiement est intégré dans le fichier `docker-compose.yml` du projet.

### Commande de lancement :
```bash
docker compose up -d vllm
```

## 3. Configuration du Modèle
Le modèle sélectionné par défaut est `Qwen/Qwen2-VL-7B-Instruct` en raison de son excellent rapport performance/mémoire pour le traitement 4K.

**Paramètres recommandés :**
* `--model Qwen/Qwen2-VL-7B-Instruct` : Modèle de vision-langage.
* `--trust-remote-code` : Nécessaire pour certains modèles VLM récents.
* `--max-model-len 4096` : Taille de fenêtre de contexte adaptée aux descriptions d'images.
* `--gpu-memory-utilization 0.9` : Pour maximiser l'utilisation de la VRAM disponible.

## 4. Test de l'API
Une fois le conteneur lancé, l'API est disponible sur le port `8000`.

**Exemple de requête (Curl) :**
```bash
curl http://localhost:8000/v1/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "Qwen/Qwen2-VL-7B-Instruct",
    "prompt": "Décris cette image en détail.",
    "max_tokens": 300
  }'
```

---
*Note : Assurez-vous d'avoir configuré votre `HUGGINGFACE_HUB_TOKEN` dans le fichier docker-compose si le modèle nécessite une authentification.*
