/**
 * Source de vérité du site.
 * Tout le contenu éditable vit ici, les composants ne font que l'afficher.
 * Les `icon` sont des clés du registre défini dans src/components/ui/icons.jsx
 */

export const profile = {
  firstName: 'Octave',
  brand: 'InfoZen',
  role: 'Vidéos tech, logiciels open source et homelab',
  tagline:
    "Je montre des astuces Windows et réseau en vidéo. Quand une astuce demande plus qu'une vidéo, j'en fais un logiciel.",
  location: 'France',
  email: 'contact.infozen68@gmail.com',
}

export const nav = [
  { id: 'hero', label: 'Accueil' },
  { id: 'about', label: 'À propos' },
  { id: 'projects', label: 'Projets' },
  { id: 'business', label: 'Business' },
  { id: 'content', label: 'Contenu' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  heading: "Moi, c'est Octave",
  paragraphs: [
    "InfoZen, c'est le nom sous lequel je publie : optimisation, sécurité, logiciels, réseau. Des vidéos courtes sur TikTok et Instagram, des tutos sur YouTube.",
    "Klyr-optimizer est parti de là. À force d'expliquer les mêmes réglages Windows un par un, autant les réunir dans une application que tout le monde peut lire et télécharger.",
    "Le reste du temps, je m'occupe de mon homelab, je dépanne des ordinateurs, j'en achète et j'en revends, et je développe un SaaS.",
  ],
  facts: [
    { term: 'Vidéo', detail: 'TikTok, Instagram, YouTube' },
    { term: 'Code', detail: 'C#, Python, JavaScript' },
    { term: 'Homelab', detail: 'Raspberry Pi 4B et serveur ZimaOS, sous Docker' },
    { term: 'Atelier', detail: 'Dépannage, achat et revente de PC' },
  ],
  // Clés du registre de logos défini dans src/components/ui/techIcons.js
  stack: [
    'react',
    'tailwindcss',
    'javascript',
    'python',
    'fastapi',
    'dotnet',
    'windows',
    'docker',
    'linux',
    'raspberrypi',
    'homeassistant',
    'ollama',
    'tailscale',
    'pihole',
    'arduino',
    'git',
    'github',
  ],
}

export const projects = [
  {
    id: 'klyr-optimizer',
    title: 'Klyr-optimizer',
    kind: 'Logiciel Windows open source, v2.5.0',
    visual: 'klyr',
    summary:
      "44 réglages Windows réunis dans une seule application, avec 11 outils et le suivi du matériel en direct. Tout se passe sur ton PC : pas de compte, pas de télémétrie, et un point de restauration avant de toucher au système. Développé avec Yahya.",
    links: [
      {
        label: 'Code source sur GitHub',
        href: 'https://github.com/InfoZen-git/Klyr-optimizer',
        icon: 'github',
      },
    ],
  },
  {
    id: 'homelab',
    title: 'Homelab',
    kind: 'Réseau et serveurs, à la maison',
    visual: 'homelab',
    summary:
      "Une Livebox 7, un switch stacké, un Archer AX3000 pour le Wi-Fi, et derrière deux machines qui font tourner sept services sous Docker. Choisis un trajet pour voir par où ça passe.",
    links: [],
  },
]

/** Chiffres de la carte Klyr, repris du README du dépôt (v2.5.0). */
export const klyr = {
  modules: [
    { name: 'Réseau', count: 9 },
    { name: 'Gaming / FPS', count: 8 },
    { name: 'Vieux PC', count: 7 },
    { name: 'Nettoyage', count: 7 },
    { name: 'Confidentialité', count: 7 },
    { name: 'Streaming / Création', count: 6 },
  ],
  news: [
    'Profils en 1 clic : gaming, performance, vie privée, équilibré',
    'Désinstallation par lot des applications du Windows Store',
    'Recherche des gros fichiers et des doublons',
    'Rapport de santé avec un bouton pour corriger',
  ],
  benchmark: '3DMark : 14 681 avant, 15 058 après le module Gaming (Ryzen 5 9600X, RTX 5060 Ti).',
}

/**
 * Homelab, rendu par HomelabRoutes.jsx dans une viewBox 960 × 400.
 * `services` : ce qui tourne dans Docker sur chaque machine.
 * `routes` : trajets animés. `hops` liste les éléments traversés dans l'ordre,
 * `segments` les tracés SVG, dessinés l'un après l'autre.
 */
export const homelab = {
  devices: [
    { id: 'internet', label: 'Internet', x: 20, y: 60, w: 120 },
    { id: 'livebox', label: 'Livebox 7', x: 220, y: 60, w: 130 },
    { id: 'remote', label: 'Appareil distant', x: 20, y: 145, w: 150 },
    { id: 'arduino', label: 'Arduino Uno R4', x: 20, y: 335, w: 150 },
  ],
  hosts: [
    {
      id: 'rpi',
      label: 'Raspberry Pi 4B',
      x: 410,
      services: [
        { id: 'pihole', label: 'Pi-hole', detail: 'DNS filtrant', y: 200 },
        { id: 'kuma', label: 'Uptime Kuma', detail: 'supervision', y: 245 },
        { id: 'lebonbot', label: 'LeBonBot', detail: 'bot Discord', y: 290 },
        { id: 'api', label: 'API métriques', detail: '', y: 335 },
      ],
    },
    {
      id: 'zima',
      label: 'Serveur ZimaOS',
      x: 710,
      services: [
        { id: 'negociateur', label: 'Négociateur IA', detail: 'Ollama', y: 200 },
        { id: 'homeassistant', label: 'Home Assistant', detail: 'domotique', y: 245 },
        { id: 'agent', label: 'Agent métriques', detail: '', y: 335 },
      ],
    },
  ],
  cables: [
    'M140 60 H220',
    'M350 60 H732 V335',
    'M432 60 V335',
    'M170 145 H432',
    'M170 335 H432',
    'M640 335 H732',
  ],
  routes: [
    {
      id: 'dns',
      label: 'Bloquer une pub',
      hops: ['livebox', 'rpi', 'pihole'],
      segments: ['M350 60 H432 V200'],
      caption: 'Les requêtes DNS de la maison passent par Pi-hole, qui écarte les domaines publicitaires.',
    },
    {
      id: 'metrics',
      label: 'Afficher les métriques',
      hops: ['arduino', 'api', 'agent'],
      segments: ['M170 335 H432', 'M640 335 H732'],
      caption: "L'écran de l'Arduino interroge l'API du Raspberry, qui demande ses mesures au serveur ZimaOS.",
    },
    {
      id: 'vpn',
      label: 'Se connecter de dehors',
      hops: ['remote', 'rpi', 'kuma'],
      segments: ['M170 145 H432 V245'],
      caption: "En déplacement, j'entre par le VPN Tailscale, par exemple pour ouvrir Uptime Kuma.",
    },
    {
      id: 'ia',
      label: "Interroger l'IA locale",
      hops: ['livebox', 'zima', 'negociateur'],
      segments: ['M350 60 H732 V200'],
      caption: 'Le modèle tourne avec Ollama sur la carte graphique du serveur, pas chez un fournisseur cloud.',
    },
  ],
}

/** Section Business : deux plaques, puis les services rendus. */
export const saas = {
  title: 'Projet SaaS',
  status: 'En développement',
  summary:
    "Mon plus gros chantier du moment. Je garde le nom et le sujet pour moi tant qu'il n'y a rien à essayer. L'annonce se fera sur les réseaux InfoZen.",
}

export const services = [
  {
    id: 'depannage',
    title: 'Dépannage et assistance informatique',
    summary:
      'Diagnostic, réparation, nettoyage, installation, réseau. Pour les particuliers et les petites entreprises.',
  },
  {
    id: 'hardware',
    title: 'Achat et revente de PC et composants',
    summary: 'Je teste et je remets en état chaque machine avant de la revendre.',
  },
]

export const channels = [
  {
    id: 'youtube',
    icon: 'youtube',
    name: "Les Astuces d'InfoZen",
    handle: 'YouTube',
    description: 'Des tutos, en format long et en Shorts.',
    // TODO : vérifie le handle exact de la chaîne YouTube.
    href: 'https://www.youtube.com/@LesAstucesdInfoZen',
    accent: '#ff0033',
  },
  {
    id: 'tiktok',
    icon: 'tiktok',
    name: 'TikTok',
    handle: '@infozen_off',
    description: 'Des astuces tech en format court.',
    href: 'https://www.tiktok.com/@infozen_off',
    accent: '#25f4ee',
  },
  {
    id: 'instagram',
    icon: 'instagram',
    name: 'Instagram',
    handle: '@infozen_off',
    description: 'Les mêmes formats courts, et le homelab.',
    href: 'https://www.instagram.com/infozen_off',
    accent: '#e1306c',
  },
  {
    id: 'discord',
    icon: 'discord',
    name: 'Discord',
    handle: 'Communauté InfoZen',
    description: 'Pour poser une question ou signaler un bug dans Klyr.',
    href: 'https://discord.com/invite/nPWU9cW3NG',
    accent: '#5865f2',
  },
]

export const socials = [
  { id: 'github', icon: 'github', label: 'GitHub', href: 'https://github.com/InfoZen-git' },
  {
    id: 'youtube',
    icon: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@LesAstucesdInfoZen',
  },
  { id: 'tiktok', icon: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@infozen_off' },
  {
    id: 'instagram',
    icon: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/infozen_off',
  },
  { id: 'discord', icon: 'discord', label: 'Discord', href: 'https://discord.com/invite/nPWU9cW3NG' },
]

export const contact = {
  heading: 'Me contacter',
  description: "Pour un dépannage, un partenariat ou une question : par e-mail ou sur le Discord.",
}
