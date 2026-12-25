/** Fiches de la section Projets. Klyr a sa propre mise en page, avec capture. */

export const klyr = {
  name: 'Klyr',
  version: '2.5.0',
  state: 'Publié',
  summary:
    'Une application Windows 10 et 11 qui regroupe 44 optimisations et 11 outils, avec le suivi du matériel en direct.',
  license:
    'Logiciel gratuit pour un usage personnel, avec code source accessible publiquement.',
  problem:
    "Accélérer ou nettoyer un PC demande souvent plusieurs utilitaires, sans savoir ce qu'ils modifient vraiment.",
  solution:
    "Une seule application, en français et en anglais, où chaque réglage est décrit. Elle peut créer un point de restauration avant une optimisation, une option qui se règle dans les paramètres.",
  role: 'Développement, en collaboration avec Yahya.',
  tech: ['C#', '.NET 10', 'WPF', 'LibreHardwareMonitor'],
  modules: [
    { name: 'Réseau', count: 9 },
    { name: 'Gaming', count: 8 },
    { name: 'Vieux PC', count: 7 },
    { name: 'Nettoyage', count: 7 },
    { name: 'Confidentialité', count: 7 },
    { name: 'Streaming', count: 6 },
  ],
  benchmark: {
    before: 14681,
    after: 15058,
    gain: '+377 points, environ 2,57 %',
    setup: 'AMD Ryzen 5 9600X, NVIDIA RTX 5060 Ti 16 Go',
  },
  network:
    "Klyr n'envoie aucune télémétrie. Il se connecte quand même à Internet pour vérifier les mises à jour (désactivable), installer celles que tu choisis avec winget et tester le réseau ou les DNS.",
  download: 'https://github.com/InfoZen-git/Klyr-optimizer/releases/latest',
  source: 'https://github.com/InfoZen-git/Klyr-optimizer',
}

export const projects = [
  {
    id: 'homelab-infozen',
    name: 'Homelab InfoZen',
    state: 'En service, évolue en continu',
    summary: "L'infrastructure que j'héberge chez moi : virtualisation, services réseau, stockage et IA locale.",
    problem: 'Apprendre à exploiter des serveurs demande de vraies machines, avec de vraies pannes.',
    solution:
      "D'anciens PC et des Raspberry Pi réunis derrière un switch administrable. Proxmox pour virtualiser, ZimaOS pour les données et l'IA, un Raspberry Pi pour les services légers.",
    role: 'Conception, installation et administration.',
    tech: ['Proxmox VE', 'ZimaOS', 'Docker', 'Tailscale'],
    link: { label: 'Voir le schéma', href: '#homelab' },
  },
  {
    id: 'agents',
    name: "Infrastructure d'agents IA",
    state: 'Expérimentation',
    summary: "Une équipe d'agents IA spécialisés, hébergée sur mon homelab.",
    problem: 'Automatiser des tâches répétitives en gardant la main sur les décisions.',
    solution:
      "Des agents répartis par spécialité, reliés à de l'IA locale. J'envisage de simplifier l'ensemble avec un seul agent par domaine.",
    role: 'Installation, intégration et tests.',
    tech: ['Hermes Agent', 'IA locale'],
  },
  {
    id: 'kubernetes',
    name: 'Cluster Kubernetes',
    state: 'Expérimentation',
    summary: 'Quatre Raspberry Pi 4 réservés aux essais Kubernetes et aux systèmes distribués.',
    problem: "Comprendre l'orchestration de conteneurs sur plusieurs machines, pas seulement en théorie.",
    solution: 'Un cluster séparé des services du quotidien, que je peux casser et réinstaller sans rien interrompre.',
    role: 'Montage, installation et expérimentation.',
    tech: ['Kubernetes', 'Raspberry Pi', 'Linux'],
  },
  {
    id: 'video-engine',
    name: 'InfoZen Video Engine',
    state: 'Prototype',
    summary: 'Un outil qui automatise une partie du montage de mes vidéos.',
    problem: 'Entre le tournage et la publication, beaucoup de temps part dans des étapes répétitives.',
    solution:
      'Un prototype en Python qui traite la vidéo et le son avec FFmpeg, et explore le sous-titrage avec Faster-Whisper. Je garde la main sur le montage final.',
    role: 'Conception et développement.',
    tech: ['Python', 'FFmpeg', 'Faster-Whisper'],
  },
  {
    id: 'lebonbot',
    name: 'LeBonBot',
    state: 'Usage privé',
    summary: "Un bot Discord personnel qui m'aide à suivre le marché du matériel informatique d'occasion.",
    problem: 'Suivre des annonces à la main prend du temps, pour peu de résultats.',
    solution: 'Un bot qui regroupe cette veille et me la présente directement dans Discord.',
    role: 'Conception, développement et hébergement.',
    tech: ['Python'],
  },
]
