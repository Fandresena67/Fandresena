import Footer from './Footer.jsx'

function Projet() {
  const projets = [
    // {
    //   id: 12,
    //   titre: "LinkGuard",
    //   description: "Application web de cybersécurité (en cours) qui analyse des URL suspectes, évalue leur niveau de risque et conserve l'historique des analyses. React, TypeScript, Tailwind CSS, FastAPI et PostgreSQL.",
    //   image: "/linkguard.png",
    //   tech: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL"],
    //   // lienDemo: "https://github.com/Fandresena67",
    //   lienLabel: "Voir sur GitHub",
    // },
        {
      id: 14,
      titre: "Cash Point Verification",
      description: "Application mobile Flutter connectée à Odoo 17 via XML-RPC, développée en stage à la Commune Urbaine de Fianarantsoa pour vérifier les paiements de taxes des cash points mobile money (Mvola, Orange Money, Airtel Money). Module Odoo personnalisé (Python) : détection automatique de l'opérateur, calcul du statut de paiement, notifications de retard, quittances PDF, tableau de bord et journal des consultations. Sécurité par rôles Agent/Superviseur, environnement Docker.",
      image: "/cashpoint-verification.png",
      tech: ["Flutter", "Dart", "Odoo 17", "Python", "XML-RPC", "PostgreSQL", "Docker"],
      lienDemo: "https://github.com/Fandresena67/Mon-projet-de-stage_26",
      lienLabel: "Voir sur GitHub",
    },
    {
      id: 13,
      titre: "MADA-COMMUNE",
      description: "Système de gestion communale développé avec Odoo 19 (Python, XML/QWeb, PostgreSQL) : citoyens et quartiers, demandes administratives avec workflow, finances, stocks et personnel. Tableau de bord, 5 profils d'accès par rôle, reçu PDF et export Excel.",
      image: "/mada-commune.png",
      tech: ["Odoo 19", "Python", "XML/QWeb", "PostgreSQL"],
      lienDemo: "https://github.com/Fandresena67/odoo-uf-commune.git",
      lienLabel: "Voir sur GitHub",
    },
    {
  id: 10,
  titre: "Tourisme Voyage Madagascar",
  description: "Plateforme touristique bilingue (FR/EN) dédiée à la découverte de Madagascar. Elle propose un catalogue de 21 destinations, 51 activités et 62 hébergements, avec recherche, filtres, pages de détail et formulaire de demande de réservation par email. Interface responsive développée avec React 19, TypeScript et Tailwind CSS v4, déployée sur Vercel.",
  image: "/tourisme-voyage-madagascar.png",
  tech: [
    "React 19",
    "TypeScript",
    "Vite 8",
    "Tailwind CSS v4",
    "React Router v7",
    "Lucide React",
    "FormSubmit",
    "Vercel"
  ],
  lienDemo: "https://tourisme-voyage-madagascar.vercel.app",
},
    {
  id: 11,
  titre: "MADA STOCK",
  description: "Application SaaS de gestion de stock multi-entreprises avec isolation des données, authentification JWT, gestion des rôles et permissions, produits, catégories, mouvements de stock, fournisseurs, clients, achats, ventes, factures, rapports, alertes et tableau de bord analytique. Interface multilingue (FR/EN/MG), gestion de plusieurs devises et PWA installable.",
  image: "/mada-stock.png",
  tech: [
    "React 18",
    "JavaScript",
    "Vite 5",
    "Tailwind CSS 3",
    "Node.js",
    "Express",
    "PostgreSQL 16",
    "JWT",
    "TanStack Query",
    "Recharts",
    "Vercel"
  ],
  lienDemo: "https://mada-stock.vercel.app/",
},
    {
      id: 7,
      titre: "HotelManager",
      description: "Application desktop full Java de gestion hôtelière : authentification sécurisée (BCrypt), gestion des clients/chambres/réservations avec anti-double-réservation, check-in/check-out automatisé, suivi des paiements, facturation imprimable, rôles utilisateurs différenciés (Admin/Réceptionniste/Gestionnaire), et interface Swing avec base de données MySQL.",
      image: "/hotelmanager-app.png",
      tech: ["Java", "Swing", "MySQL", "JDBC", "BCrypt"],
      lienDemo: "https://github.com/Fandresena67/HotelManager",
    },
    {
      id: 9,
      titre: "Yummy Restaurant",
      description: "Site web vitrine pour un restaurant avec 12 sections (Hero, About, Menu, Events, Chefs, Gallery...), système de traduction multilingue (EN/FR/DE) avec react-i18next, mode sombre persistant, carrousels interactifs, et formulaire de réservation connecté à FormSubmit pour l'envoi d'emails. Design 100% responsive et déployé sur Vercel.",
      image: "/yummy-restaurant.png",
      tech: [
        "React",
        "Vite",
        "Tailwind CSS",
        "react-i18next",
        "JavaScript",
        "FormSubmit"
      ],
      lienDemo: "https://fandresena-restaurant.vercel.app",
    },

    {
      id: 8,
      titre: "MADA DIGITAL AGENCY",
      description: "Plateforme web Full-Stack pour une agence digitale avec présentation des services et projets, formulaire de contact connecté à une API, enregistrement des messages dans PostgreSQL, notifications par email et espace d'administration sécurisé avec authentification JWT.",
      image: "/mada-digital-agency.png",
      tech: [
        "React",
        "Vite",
        "Tailwind CSS",
        "React Router",
        "Node.js",
        "Express",
        "PostgreSQL",
        "JWT",
        "Nodemailer"
      ],
      // https://github.com/Fandresena67/mada-digital-agency
      lienDemo: "https://mada-digital-agency-nine.vercel.app/",
    },

    {
      id: 5,
      titre: "Système de réservation de voyage",
      description: "Architecture microservices complète : 6 services indépendants communiquant en REST et en événements asynchrones (RabbitMQ), avec API Gateway, authentification JWT et espace administrateur. Déployé en production (Render, Vercel, TiDB Cloud).",
      image: "/reservation-voyage.png",
      tech: ["React", "Node.js", "Express", "MySQL", "RabbitMQ", "Docker"],

      // https://github.com/Fandresena67/reservation-voyage
      // lienGithub: "https://github.com/Fandresena67/reservation-voyage",

      lienDemo: "https://reservation-voyage-two.vercel.app/",
    },

    {
      id: 6,
      titre: "Fandresena Hotel",
      description: "Application de gestion et réservation hôtelière full stack : frontend React/Vite avec Tailwind CSS, backend Node.js/Express, notifications par email via Resend. Déployé en production (Vercel pour le frontend, Railway pour le backend).",
      image: "/hotel-app.png",
      tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Resend"],
      lienDemo: "https://hotel-frotend.vercel.app/",
    },



    // {
    //   id: 1,
    //   titre: "Portfolio personnel",
    //   description: "Portfolio moderne développé avec React, React Router et Bootstrap pour présenter mon profil, mes compétences et mes projets. Interface responsive déployée sur Vercel.",
    //   image: "/fa.png",
    //   tech: ["React", "React Router", "Bootstrap", "Vite", "Vercel"],

    //   lienDemo: "https://fandresena-five.vercel.app",
    // },
    {
      id: 4,
      titre: "STOCKPRO",
      description: "Application de gestion de stock pour boutique informatique avec suivi des mouvements, alertes de seuil critique et persistance des données via le LocalStorage.",
      image: "/stock.png",
      tech: ["LocalStorage", "JavaScript", "CSS3", "HTML5"],
      lienDemo: "https://stock-app-two-beta.vercel.app/",
    },
    
    {
      id: 2,
      titre: "App Météo",
      description: "Application météo qui utilise une API pour afficher la température d'une ville en temps réel.",
      image: "/meteo.png",
      tech: ["React", "API", "Bootstrap"],
      lienDemo: "https://app-meteo-f7.vercel.app",
    },

    {
      id: 3,
      titre: "Todo List",
      description: "Liste de tâches avec ajout, suppression et stockage local.",
      image: "/todo.png",
      tech: ["html", "LocalStorage", "Javacript", "CSS3"],
      lienDemo: "https://fandy7-todo-liste.vercel.app/",
    },

    
  ]

  return (
    <>
      <div className="container mt-5">
        <h1 className="display-5 fw-bold text-center mb-2 mt-5">
          Mes Projets
        </h1>

        <p className="text-center text-muted mb-5">
          Découvrez mes réalisations récentes
        </p>

        <div className="row">
          {projets.map((projet) => (
            <div key={projet.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 overflow-hidden">
                <img
                  src={projet.image}
                  className="card-img-top"
                  alt={projet.titre}
                  style={{ height: '200px', objectFit: 'cover' }}
                />

                <div className="card-body d-flex flex-column p-4">
                  <h5 className="card-title fw-bold">
                    {projet.titre}
                  </h5>

                  <p className="card-text text-muted flex-grow-1">
                    {projet.description}
                  </p>

                  <div className="mb-3">
                    {projet.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="badge bg-primary me-1 mb-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={projet.lienDemo}
                    className="btn btn-accent btn-sm"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {projet.lienLabel || "Voir le site"} →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Projet