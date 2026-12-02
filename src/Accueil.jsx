import { Link } from 'react-router-dom'
import Footer from './Footer.jsx'

function Accueil() {
  return (
    <>
      <div className="container mt-5">
        <div className="row align-items-center mb-5" style={{ minHeight: "70vh" }}>

          <div className="col-md-5 text-center mt-4 mt-md-0">
            <img
              src="/img.png"
              className="hero-photo rounded-circle border border-3 border-white"
              width="220"
              height="220"
              style={{ objectFit: "cover" }}
              alt="Photo de profil de Fandresena"
            />
          </div>

          <div className="col-md-7 mt-5">
            <div className="hero-card rounded-4 p-5">
              <p className="text-uppercase fw-semibold mb-2" style={{ color: "var(--accent)", letterSpacing: "1.5px", fontSize: "0.85rem" }}>
                Disponible pour un stage ou un premier emploi
              </p>
              <h1 className="display-4 fw-bold mb-3">
                Salut, moi c'est <span style={{ color: "var(--primary)" }}>Fandresena</span>
              </h1>
              <h2 className="fs-4 text-muted mb-4" style={{ fontWeight: 400 }}>
                Développeur Web Full Stack Junior - Web, mobile et Odoo
              </h2>
              <div className="d-flex gap-2 flex-wrap mb-3">
  <span className="badge bg-primary fs-6 px-3 py-2">🐧 Ubuntu / Linux</span>
  <span className="badge bg-secondary fs-6 px-3 py-2">Git</span>
           <span className="badge bg-secondary fs-6 px-3 py-2">VS Code</span>
</div>
              <p className="lead mb-4">

                  Étudiant en troisième année de Licence en Informatique à l'EMIT
                  (Université de Fianarantsoa), je réalise des applications web, mobiles
                  et desktop avec React, Node.js, Python et PostgreSQL. Pendant mon stage
                  à la Commune Urbaine de Fianarantsoa, j'ai développé une application mobile
                  de vérification des paiements de taxes communales intégrée à Odoo 17.
              </p>

              <div className="d-flex gap-3 flex-wrap position-relative" style={{ zIndex: 1 }}>
                <Link to="/projet" className="btn btn-accent btn-lg px-4">
                  Voir mes projets
                </Link>
                <a href="/cv_fandresena.pdf" download="CV-Fandresena.pdf" className="btn btn-outline-primary btn-lg px-4">
                  Télécharger mon CV
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  )
}

export default Accueil