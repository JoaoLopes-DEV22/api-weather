  import { useState } from "react";
  import "./style/style.css";
  // import './js/script.js'
  import Swal from "sweetalert2";

  export default function WeatherApp() {
    const [country, setCountry] = useState("Taubaté");

    const handleSearch = () => {
      Swal.fire({
        title: "Pesquisando...",
        text: `Buscando previsão para ${country}`,
        icon: "info",
      });
    };

    return (
      <div>
        <header>
          <div className="main-header">
            <div className="img-area">
              <img src="./img/logo.png" alt="Logo" />
            </div>
            <div className="search-area">
              <input
                type="text"
                name="search-input"
                placeholder="Pesquisar na Web"
                id="search-input"
              />
            </div>
            <div className="btn-login">
              <img
                src="img/modo-escuro.png"
                alt="Alternar tema"
                id="theme-toggle"
              />
              <button>Entrar</button>
            </div>
          </div>
        </header>

        <div className="secundary-header">
          <nav>
            <ul>
              <li>
                <a href="/">Texto</a>
              </li>
            </ul>
            <ul>
              <li>
                <a href="/">Tradutor</a>
              </li>
            </ul>
            <ul>
              <li>
                <a href="/">Conversa</a>
              </li>
            </ul>
            <ul>
              <li>
                <a href="/">Aplicativos</a>
              </li>
            </ul>
            <ul>
              <li>
                <a href="/">Para negócios</a>
              </li>
            </ul>
            <ul>
              <li>
                <a href="/">Ajuda</a>
              </li>
            </ul>
          </nav>
        </div>

        <main>
          <div className="container">
            <div className="translate">
              <div className="insert-text">
                <div className="title-area">
                  <h1 id="title-page" className="title-page">
                    Previsão do Tempo
                  </h1>
                </div>
                <div className="select-area">
                  <select
                    name="country"
                    id="country"
                    className="choice-language"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  >
                    <option value="Taubaté">Taubaté (Brasil)</option>
                    <option value="Paris">Paris (França)</option>
                    <option value="Madrid">Madrid (Espanha)</option>
                    <option value="Hong Kong">Hong Kong (China)</option>
                    <option value="Phoenix">Phoenix (Estados Unidos)</option>
                  </select>
                </div>
                <div className="btn-area">
                  <button id="search-country" onClick={handleSearch}>
                    Pesquisar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer>
          <p>Desenvolvido por João Victor Oliveira</p>
        </footer>
      </div>
    );
  }
