const rootNode = document.getElementById("app");
const root = ReactDOM.createRoot(rootNode);
root.render(<App />);

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };
  return (
    <>
      <article className="contact-section">
        <h3>CONTACT</h3>

        <p>
          Vous habitez <strong>dans la ville de Kampala</strong> et vous avez
          besoin d'aide ? Nous sommes là pour vous.
        </p>

        <form className="contact-form" onChange={handleSubmit}>
          <div className="form-group">
            <label>Nom:</label>
            <input type="text" placeholder="Votre nom" />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input type="email" placeholder="Votre email" />
          </div>

          <div className="form-group">
            <label>Cellulaire:</label>
            <input type="tel" placeholder="Votre numéro" />
          </div>

          <button type="submit">Envoyer</button>
        </form>
      </article>

      <div className="hero-section">
        <img src="img/img/43.jpeg" alt="CEPAC Church" />
        <h4>IL Y A UNE PLACE POUR TOI À CEPAC</h4>
        <p>ENTEBBE ROAD OPPOSITE PETROCY, CHUBIYE</p>
      </div>
    </>
  );
}

function Pictur() {
  const PictureOfLeader = [
    {
      id: 4,
      src: "img/img/15.jpeg",
      name: "JOSEPH MUKENGE",
      titre: "PASTEUR FONDATEUR",
    },
    {
      id: 1,
      src: "img/img/1.jpeg",
      name: "AARON BALUME",
      titre: "RESPONSABLE INTERCESSION",
    },
    {
      id: 8,
      src: "img/img/8.jpeg",
      name: "MUKOBELWA MUYENGO JOHN",
      titre: "COORDINATEUR CULTE MATINAL",
    },
    {
      id: 7,
      src: "img/img/4.jpeg",
      name: "RIPHIN MBILIZI",
      titre: "PASTEUR CEPAC KIDS ",
    },
    {
      id: 6,
      src: "img/img/5.jpeg",
      name: "ISAYA MULUME",
      titre: "PASTEUR ACCEUIL",
    },
    {
      id: 2,
      src: "img/img/6.jpeg",
      name: "JOHN KYALONDAWA",
      titre: "RESPONSABLE LOUANGE",
    },
    {
      id: 8,
      src: "img/img/9.jpeg",
      name: "MUBIRU RAMAZANI",
      titre: "EVANGELISTE",
    },

    {
      id: 5,
      src: "img/img/10.jpeg",
      name: "DANIEL MULOMBA",
      titre: "RESPONSABLE JEUNESSE (15-25)",
    },
    {
      id: 3,
      src: "img/img/7.jpeg",
      name: "JACK MAN.",
      titre: "DIRECTEUR MUSICAL",
    },
  ];
  return (
    <div className="leaders-section">
      <h2>Nos Leaders</h2>

      <p>
        Rencontrez l'équipe ministérielle qui prend soin de la famille CEPAC.
      </p>

      <div className="leaders-grid">
        {PictureOfLeader.map((item) => (
          <div className="leader-card" key={item.id}>
            <img src={item.src} alt={item.name} />
            <div className="leader-info">
              <small>{item.titre}</small>
              <h3>{item.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Verse() {
  const versOfDay = [
    {
      id: 1,
      article:
        "Déchargez-vous sur Dieu de tous vos soucis, car Lui-même prend soin de vous.",
      small: "1 Pierre 5:7",
    },
    {
      id: 2,
      article: "L'Éternel est mon berger : je ne manquerai de rien.",
      small: "Psaume 23:1",
    },
    {
      id: 3,
      article: "Je puis tout par celui qui me fortifie.",
      small: "Philippiens 4:13",
    },
    {
      id: 4,
      article:
        "Car je connais les projets que j’ai formés sur vous, dit l’Éternel.",
      small: "Jérémie 29:11",
    },
  ];

  // Random au chargement
  const [index, setIndex] = React.useState(
    Math.floor(Math.random() * versOfDay.length),
  );

  const nextVerse = () => {
    setIndex((prev) => (prev + 1) % versOfDay.length);
  };

  const prevVerse = () => {
    setIndex((prev) => (prev === 0 ? versOfDay.length - 1 : prev - 1));
  };

  return (
    <div className="verse-container">
      <button onClick={prevVerse} className="arrow">
        ‹
      </button>

      <div className="verse-content">
        <p>{versOfDay[index].article}</p>
        <small>{versOfDay[index].small}</small>
      </div>

      <button onClick={nextVerse} className="arrow">
        ›
      </button>
    </div>
  );
}

function Article() {
  const videoData = [
    {
      id: 1,
      src: "img2/1.png",
      linK: "https://www.youtube.com/live/v1-DyiSr_RU?si=9xryoVXRzDZJdmte",
      article:
        "Culte dominical – Un moment puissant de louange, d’adoration et de prédication de la Parole de Dieu.",
    },

    {
      id: 2,
      src: "img2/2.png",
      linK: "https://www.youtube.com/live/58jKDok9F-A?si=kzfz5wPPWe1BkwgL",
      article:
        "Enseignement biblique – Approfondissement des Écritures et croissance spirituelle dans la foi chrétienne.",
    },

    {
      id: 3,
      src: "img2/3.png",
      linK: "https://www.youtube.com/live/aTXldXUF6dA?si=eBVktjkJfNpS3i1Z",
      article:
        "Soirée de prière – Intercession, communion fraternelle et recherche de la présence du Saint-Esprit.",
    },

    {
      id: 4,
      src: "img2/4.png",
      linK: "https://www.youtube.com/live/VbFE1rRcNFg?si=jfKtcoY-LlTTmPU7",
      article:
        "Conférence chrétienne – Message d’encouragement, témoignages et édification du corps de Christ.",
    },

    {
      id: 5,
      src: "img2/5.png",
      linK: "https://www.youtube.com/live/-I94PukoWiY?si=7pYJIbdq9L1aDh7u",
      article:
        "Programme spécial – Célébration, chants spirituels et temps de reconnaissance envers Dieu.",
    },

    {
      id: 6,
      src: "img2/6.png",
      linK: "https://www.youtube.com/live/sloeSBycMU4?si=I09p7Vf0bXDUSDFJ",
      article:
        "Séminaire de formation – Discipulat, leadership chrétien et engagement dans le service de l’église.",
    },

    {
      id: 7,
      src: "img2/7.png",
      linK: "https://www.youtube.com/live/1bMdonG0r9o?si=tB5iwHXTbs7dKX2S",
      article:
        "Évangélisation – Partage de l’Évangile, mission et impact dans la communauté locale.",
    },
  ];

  return (
    <div className="article">
      <h2>NOS MESSAGES</h2>

      <a
        href="https://www.youtube.com/live/wQMyaYrdiE0?si=HNiPwk7b5Ulari4g"
        className="featured-message"
      >
        <p>MISINGI YA WOKOVU</p>
        <small>Pst.Aron Balume</small>
        <p className="featured-description">
          Laissez-vous transformer, encourager et fortifier par un message
          inspiré qui bénira votre vie spirituelle.
        </p>
      </a>

      <div className="horizontal-scroll">
        {videoData.map((item) => (
          <VideoCard
            key={item.id}
            src={item.src}
            article={item.article}
            linK={item.linK}
            item={item}
          />
        ))}
      </div>
      <a
        className="see-more-btn"
        href="https://www.youtube.com/@8%C3%A8meCEPACUGANDAMISSIONKampalaC/streams"
        target="_blank"
        rel="noreferrer"
      >
        VOIR TOUS NOS MESSAGES
      </a>
    </div>
  );
}

function VideoCard({ item }) {
  return (
    <div className="video-card">
      <a href={item.linK} target="_blank" rel="noreferrer">
        <img src={item.src} alt="video" />
      </a>

      <p>{item.article}</p>
    </div>
  );
}

function Sidebar() {
  return (
    <article className="sidebar">
      <h1>NOTRE ÉGLISE</h1>

      <p>
        L'église 8ème CEPAC Uganda Mission est une famille spirituelle
        passionnée de Dieu, qui se réunit en Uganda pour rechercher sa présence,
        écouter sa parole et passer des supers temps ensemble. Une église qui
        aime les gens et qui les forme pour qu’à leur tour ils puissent impacter
        leur génération.
      </p>
    </article>
  );
}

function Header() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 80);
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [menuOpen, setMenuOpen] = React.useState(false);

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <img src="img/log.jpeg" alt="logo" className="logo" />

        <nav>
          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            <li>NOTRE EGLISE</li>
            <li>EVENEMENTS</li>
            <li>MESSAGES</li>
            <li>LEADERS</li>
            <li>TEMOIGNER</li>
            <li>DONNER</li>
          </ul>
        </nav>
        <div className="menu-icon" onClick={toggleMenu}>
          ☰
        </div>
      </div>
    </header>
  );
}

function Header2() {
  return (
    <>
      <div className="church-wrapper">
        <div className="church-content">
          <h1>UNE ÉGLISE EN OUGANDA</h1>
          <h1 className="highlight">PASSIONNÉE DE JÉSUS</h1>

          <div className="schedule">
            <p>DIMANCHE — 10 h : Célébrations</p>
            <p>JEUDI 16 h : la Parole / d’adoration</p>
            <p>CHIBUYE /ENTEEBE ROAD /OPPOSITE PETRO-CITY</p>
            <p>MARDI — 16 h : la Parole / d’adoration</p>
            <p>VENDREDI — 19 h : De l’Esprit/ 100 % intercession</p>
          </div>
        </div>
      </div>
    </>
  );
}

function App() {
  const images = [
    "img/background.jpeg",
    "img/background1.jpeg",
    "img/background2.jpeg",
    "img/background3.jpeg",
    "img/background4.jpeg",
  ];

  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1,
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section
        style={{
          height: "100vh",
          backgroundImage: `url(${images[index]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Header />
        <Header2 />
      </section>

      <section>
        <Sidebar />
        <Article />
        <Verse />
        <Pictur />
        <Contact />
      </section>
      <footer className="footer">
        <div className="footer-container">
          {/* Column 1 */}
          <div className="footer-section">
            <h4>EGISE 8ème CEPAC</h4>
            <p>Retrouvez-nous :</p>
            <ul>
              <li>
                Le <strong>dimanche à 10 H</strong> à Chibuye pour notre culte
                de célébration !
              </li>
              <li>
                Le <strong>mardi à 19 H</strong> : mardi de l’Esprit / de la
                Parole
              </li>
              <li>
                Le <strong>vendredi à 19 H</strong> : Intercession & Adoration
              </li>
            </ul>
            <div className="social-icons">
              <a href="#">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="#">
                <i className="fa-brands fa-youtube"></i>
              </a>
              <a href="#">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#">
                <i className="fa-brands fa-tiktok"></i>
              </a>
            </div>
            {/* add icon for facebook, youtube, instagram, and tiktok */}
          </div>

          <div className="footer-section">
            <h4>ADRESSE DES CELEBRATIONS</h4>
            <p>Eglise Plénitude</p>
            <ul>
              <li>Espaces INNOV</li>
              <li>Entebbe Road</li>
              <li>Opposite Chibuye</li>
              <li>Uganda</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>CONTACT</h4>
            <ul>
              <li>Kampala : Chibuye@eglise8emecepac.com</li>
              <li>Ailleurs : contact@eglise8emecepac.com</li>
              <li>Partagez votre témoignage avec nous 🙏</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
