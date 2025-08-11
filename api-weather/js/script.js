// Modo Escuro
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Função para trocar o tema
    function toggleTheme() {
        // Adiciona ou remove a classe 'dark-mode' do body ao clicar no botão de troca de tema
        body.classList.toggle('dark-mode');

        // Salva o tema escolhido no armazenamento local
        const isDarkMode = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDarkMode ? 'dark-mode' : '');
    }

    // Verifica o tema salvo no armazenamento local ao carregar a página
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.classList.add(currentTheme);
    }

    themeToggle.addEventListener('click', toggleTheme);
});


// API Previsão do Tempo

document.getElementById('search-country').addEventListener('click', encontrarPrevisao)

function encontrarPrevisao() {
    const cidade = document.getElementById('country').value;
    const chaveAPI = '3afa3c58bf8d4d3674b9ffed933da0c2';
    const url = `http://api.openweathermap.org/data/2.5/weather?q=${cidade}&lang=pt_br&appid=${chaveAPI}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao obter dados do servidor');
            }
            return response.json();
        })
        .then(data => {
            // Processar os dados do clima
            const cidade = data.name
            const temperatura = data.main.temp;
            const umidade = data.main.humidity;
            const descricaoClima = data.weather[0].description;
            const atmosfera = data.main.pressure;
            const temperaturaMaxima = data.main.temp_max;
            const velocidadeDoVento = data.wind.speed;


            console.log(`Cidade: ${cidade}`);
            console.log(`Temperatura: ${temperatura.toFixed(2)}°C`);
            console.log(`Umidade: ${umidade}%`);
            console.log(`Descrição do clima: ${descricaoClima}`);
            console.log(`Atmosfera: ${atmosfera}`);
            console.log(`Temperatura Maxima: ${temperaturaMaxima}°C`)
            console.log(`Nascer do Sol: ${velocidadeDoVento}`)

            if (descricaoClima == "nublado") {
                Swal.fire({
                    title: cidade,
                    html: `Temperatura: <b>${temperatura.toFixed(0)}°C</b><br>Umidade: <b>${umidade}%</b> <br>Descrição do clima: <b>${descricaoClima}</b><br>Atmosfera: <b>${atmosfera}</b><br>Temperatura Maxima: <b>${temperaturaMaxima.toFixed(0)}°C</b><br>Velocidade do Vento: <b>${velocidadeDoVento}m/s</b>`,
                    imageUrl: "img/nublado.gif",
                    imageWidth: 400,
                    imageHeight: 200,
                    imageAlt: "Custom image"
                });
            }

            else if (descricaoClima == "céu limpo") {
                Swal.fire({
                    title: cidade,
                    html: `Temperatura: <b>${temperatura.toFixed(0)}°C</b><br>Umidade: <b>${umidade}%</b> <br>Descrição do clima: <b>${descricaoClima}</b><br>Atmosfera: <b>${atmosfera}</b><br>Temperatura Maxima: <b>${temperaturaMaxima.toFixed(0)}°C</b><br>Velocidade do Vento: <b>${velocidadeDoVento}m/s</b>`,
                    imageUrl: "img/sol.gif",
                    imageWidth: 400,
                    imageHeight: 200,
                    imageAlt: "Custom image"
                });
            }
            else if (descricaoClima == "trovoadas" || descricaoClima == "chuvas") {
                Swal.fire({
                    title: cidade,
                    html: `Temperatura: <b>${temperatura.toFixed(0)}°C</b><br>Umidade: <b>${umidade}%</b> <br>Descrição do clima: <b>${descricaoClima}</b><br>Atmosfera: <b>${atmosfera}</b><br>Temperatura Maxima: <b>${temperaturaMaxima.toFixed(0)}°C</b><br>Velocidade do Vento: <b>${velocidadeDoVento}m/s</b>`,
                    imageUrl: "img/chuva.gif",
                    imageWidth: 400,
                    imageHeight: 200,
                    imageAlt: "Custom image"
                });
            }
            else if (descricaoClima == "nuvens dispersas") {
                Swal.fire({
                    title: cidade,
                    html: `Temperatura: <b>${temperatura.toFixed(0)}°C</b><br>Umidade: <b>${umidade}%</b> <br>Descrição do clima: <b>${descricaoClima}</b><br>Atmosfera: <b>${atmosfera}</b><br>Temperatura Maxima: <b>${temperaturaMaxima.toFixed(0)}°C</b><br>Velocidade do Vento: <b>${velocidadeDoVento}m/s</b>`,
                    imageUrl: "img/dispersas.gif",
                    imageWidth: 400,
                    imageHeight: 200,
                    imageAlt: "Custom image"
                });
            }
        })
        .catch(error => {
            console.error('Erro ao processar solicitação:', error);
        });
}







