import agents from '../assets/videos/agents-ep2.webp'
import homelab from '../assets/videos/homelab.webp'
import homelabShort from '../assets/videos/homelab-ep1.webp'
import montage from '../assets/videos/montage-pc.webp'
import thermal from '../assets/videos/pate-thermique.webp'

/** Vraies vidéos de la chaîne, avec leurs miniatures. La première est mise en avant. */
export const videos = [
  { id: 'Sn3VrhGUyvM', title: "J'ai transformé de vieux PC en serveurs personnels", kind: 'Vidéo', image: homelab },
  { id: 'YPzBt44b840', title: 'Mon homelab, épisode 1 : des serveurs et des agents IA à la maison', kind: 'Short', image: homelabShort },
  { id: 'Dci4vswNmkY', title: "Mon homelab, épisode 2 : ma propre équipe d'agents IA", kind: 'Short', image: agents },
  { id: '9bbE4xzGoo0', title: "Changer la pâte thermique d'une carte graphique", kind: 'Vidéo', image: thermal },
  { id: '6ETqJMxdpks', title: 'Monter son PC : le guide simple', kind: 'Vidéo', image: montage },
]

/** Relevé à la main sur le profil public : changer les deux valeurs ensemble. */
export const tiktok = { followers: 2273, date: '25 décembre 2026' }

export const infozen = {
  summary:
    "InfoZen, c'est mon activité autour de l'informatique, en Alsace. J'y propose des prestations, je développe des outils et je publie des vidéos.",
  services: [
    'Assistance informatique',
    'Dépannage informatique',
    'Montage de PC',
    'Optimisation de PC',
  ],
  shared: ['Vidéos et vulgarisation', 'Homelab et auto-hébergement', 'Outils comme Klyr'],
}

export const saas = {
  title: 'Projet SaaS B2B en cybersécurité',
  state: 'En développement',
  summary:
    "Un produit indépendant d'InfoZen, destiné aux entreprises. Il n'est pas encore commercialisé.",
  covers: [
    'Architecture logicielle',
    'Sécurité',
    'Gestion des environnements',
    'Développement SaaS',
  ],
}
