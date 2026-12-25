/** Identité, parcours, compétences et contact. */

export const profile = {
  firstName: 'Octave',
  brand: 'InfoZen',
  headline:
    "Étudiant en BTS CIEL et technicien informatique en alternance. Je m'intéresse aux infrastructures, à la cybersécurité et au développement logiciel.",
  facts: [
    { term: 'Poste', detail: "Technicien informatique en alternance, mairie d'Illzach" },
    { term: 'Formation', detail: 'BTS CIEL' },
    { term: 'Ensuite', detail: 'Licence systèmes et réseaux visée à Strasbourg, rentrée 2027' },
    { term: 'Région', detail: 'Alsace' },
  ],
  email: 'contact.infozen68@gmail.com',
  /** Déposer le PDF dans public/ puis écrire ici 'cv.pdf' : le bouton apparaît. */
  cv: null,
}

/** Sections, dans l'ordre de la page. L'accueil est atteint par le logo. */
export const nav = [
  { id: 'parcours', label: 'Parcours' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projets', label: 'Projets' },
  { id: 'homelab', label: 'Homelab' },
  { id: 'entrepreneuriat', label: 'Entrepreneuriat' },
  { id: 'contenu', label: 'Contenu' },
  { id: 'contact', label: 'Contact' },
]

export const journey = [
  {
    period: 'En cours',
    title: 'Technicien informatique en alternance',
    place: "Service informatique de la mairie d'Illzach",
    groups: [
      {
        name: 'Support',
        items: [
          'Assistance aux utilisateurs et suivi des tickets dans GLPI',
          "Diagnostic et résolution d'incidents",
          'Interventions dans les écoles et les bâtiments municipaux',
          'Maintenance des équipements',
        ],
      },
      {
        name: 'Systèmes et infrastructure',
        items: [
          'Administration de systèmes Windows, Windows Server et Linux',
          'Supervision avec Zabbix et Centreon',
          'Virtualisation avec Proxmox',
          "Participation à des projets d'infrastructure",
        ],
      },
    ],
  },
  {
    period: 'En cours',
    title: 'BTS CIEL',
    place: 'Cybersécurité, Informatique et réseaux, Électronique',
  },
  {
    period: 'Septembre 2027',
    title: 'Projet : licence en systèmes et réseaux',
    place: "À Strasbourg, idéalement en alternance. C'est la poursuite d'études que je vise, pas encore une admission.",
    planned: true,
  },
]

/**
 * Où chaque compétence est pratiquée. Une compétence peut figurer dans
 * plusieurs contextes ; en cas de doute, choisir le plus modeste.
 */
export const skillContexts = [
  { id: 'work', label: 'Au travail' },
  { id: 'personal', label: 'Projets personnels' },
  { id: 'training', label: 'Formation et laboratoire' },
  { id: 'learning', label: 'Apprentissage et essais' },
]

/** Un nom présent dans techIcons.js s'affiche avec son logo. */
export const skills = [
  {
    domain: 'Systèmes et réseaux',
    work: ['Windows', 'Windows Server', 'Linux'],
    personal: ['Linux', 'TCP/IP', 'DNS', 'Réseaux locaux', 'OPNsense', 'Tailscale'],
    training: ['TCP/IP', 'DHCP', 'Active Directory', 'Windows Server'],
  },
  {
    domain: 'Infrastructure et virtualisation',
    work: ['Proxmox VE'],
    personal: [
      'Proxmox VE',
      'Docker',
      'Kubernetes',
      'Raspberry Pi',
      'ZimaOS',
      'Auto-hébergement',
      'Reverse proxy',
    ],
    training: ['VMware'],
    learning: ['Kubernetes'],
  },
  {
    domain: 'Supervision et support',
    work: ['GLPI', 'Zabbix', 'Centreon', 'Ticketing', 'Diagnostic informatique'],
    personal: ['Uptime Kuma'],
    training: ['Grafana'],
  },
  {
    domain: 'Développement logiciel',
    personal: [
      'C#',
      '.NET 10',
      'WPF',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'PowerShell',
      'Git',
      'GitHub',
    ],
    training: ['GitLab'],
    learning: ['Rust'],
  },
  {
    domain: 'Cybersécurité',
    personal: [
      'Segmentation réseau',
      'Pare-feu',
      'Gestion des accès',
      'Gestion des secrets',
      'Chiffrement TLS',
      'Isolation des environnements',
      'Durcissement des systèmes',
    ],
  },
  {
    domain: 'IA et automatisation',
    personal: [
      'Agents IA',
      "Orchestration d'agents",
      'IA locale',
      'Automatisation de workflows',
      'Automatisation de tâches informatiques',
      'Développement assisté par IA',
    ],
  },
  {
    domain: 'Hardware et électronique',
    personal: ['Montage de PC', 'Diagnostic matériel', 'Optimisation matérielle', 'Arduino'],
    training: ['ESP32', 'LoRa', 'Capteurs DS18B20'],
    learning: ['LoRa'],
  },
]

export const socials = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/InfoZen-git' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@LesAstucesdInfoZen' },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@infozen_off' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/infozen_off/' },
  { id: 'discord', label: 'Discord', href: 'https://discord.gg/nPWU9cW3NG' },
]
