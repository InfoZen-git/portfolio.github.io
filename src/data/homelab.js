/**
 * Inventaire public du homelab. Ne jamais y mettre d'adresse IP, de port,
 * de nom d'hôte ou d'identifiant de réseau.
 */
export const machines = [
  {
    id: 'm700',
    name: 'Lenovo ThinkCentre M700 Tiny',
    role: 'Virtualisation',
    os: 'Proxmox VE',
    specs: [],
    services: ['Hermes Agent', 'Reverse proxy', 'Machines virtuelles et conteneurs'],
  },
  {
    id: 'zima',
    name: 'Serveur ZimaOS',
    role: 'Stockage, médias et IA locale',
    os: 'ZimaOS',
    specs: ['AMD Ryzen 7 3700X', '32 Go de RAM', 'NVIDIA GeForce RTX 3070 8 Go', 'Boîtier be quiet!'],
    services: ['NAS', 'Jellyfin', 'Nextcloud', 'Home Assistant', 'Ollama', 'Conteneurs Docker'],
  },
  {
    id: 'rpi',
    name: 'Raspberry Pi 4',
    role: 'Services du quotidien',
    os: 'Linux',
    specs: ['2 Go de RAM'],
    services: ['Pi-hole', 'Uptime Kuma', 'ntfy', 'Tailscale', 'LeBonBot', 'API en FastAPI'],
  },
  {
    id: 'cluster',
    name: 'Cluster de 4 Raspberry Pi 4',
    role: 'Expérimentation',
    os: 'Linux',
    specs: ['4 Raspberry Pi 4 dédiés'],
    services: ['Kubernetes'],
  },
]

export const networkSwitch = 'Switch TP-Link TL-SG108PE V4 : 8 ports, PoE, administrable (Easy Smart).'

/**
 * Parcours de démonstration. `path` liste les étapes dans l'ordre, `uses` les
 * services sollicités. Départ au routeur, auquel les appareils sont connectés.
 */
export const routes = [
  {
    id: 'dns',
    label: 'Résolution DNS',
    path: ['router', 'switch', 'rpi', 'switch', 'router', 'internet'],
    uses: ['Pi-hole'],
    caption:
      "Un appareil réglé sur Pi-hole lui demande l'adresse d'un site. Si le domaine est sur une liste de blocage, la demande s'arrête là. Sinon, elle repart vers un serveur DNS sur Internet.",
  },
  {
    id: 'service',
    label: 'Service auto-hébergé',
    path: ['router', 'switch', 'm700', 'switch', 'zima'],
    uses: ['Reverse proxy', 'Nextcloud'],
    caption: 'Le reverse proxy du Lenovo reçoit la demande, puis la transmet à Nextcloud sur ZimaOS.',
  },
  {
    id: 'streaming',
    label: 'Streaming',
    path: ['router', 'switch', 'zima', 'switch', 'router'],
    uses: ['NAS', 'Jellyfin'],
    caption: "Jellyfin lit le film stocké sur le serveur et renvoie la vidéo à l'appareil.",
  },
  {
    id: 'ia',
    label: 'Tâche IA',
    path: ['router', 'switch', 'm700', 'switch', 'zima'],
    uses: ['Hermes Agent', 'Ollama'],
    caption: "Hermes Agent prépare la demande et l'envoie à Ollama, qui calcule la réponse sur la carte graphique.",
  },
  {
    id: 'kubernetes',
    label: 'Charge Kubernetes',
    path: ['router', 'switch', 'cluster'],
    uses: ['Kubernetes'],
    caption: "Kubernetes reçoit la charge et choisit lequel des quatre Raspberry Pi va l'exécuter.",
  },
]
