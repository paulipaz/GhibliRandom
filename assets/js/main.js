class GhibliRandomizer {
    constructor() {
        this.url = "https://ghibliapi.vercel.app/films"; 
        this.cache = null;
        this.display = document.getElementById('display-area');
        this.init();
    }

    init() {
        document.getElementById('btnRandom').onclick = () => this.obtenerAleatorio();
    }

    async obtenerDatos() {
        if (this.cache) return this.cache;
        
        this.display.classList.remove('d-none');
        this.display.innerHTML = '<div class="spinner-border text-info d-block mx-auto"></div>';
        
        try {
            const res = await fetch(this.url);
            if (!res.ok) throw new Error("Error en la respuesta del servidor");
            this.cache = await res.json();
            return this.cache;
        } catch (e) {
            console.error("Error de conexión:", e);
            this.display.innerHTML = `
                <div class="alert alert-danger text-center">
                    No se pudo conectar con el mundo Ghibli. <br>
                    <small>Intenta abrir este archivo con <b>Live Server</b>.</small>
                </div>`;
            return [];
        }
    }

    renderCard({ image, title, director, release_date, description, rt_score }) {
        return `
            <div class="movie-item animate-fade-in">
                <img src="${image}" class="poster-img" onerror="this.src='https://via.placeholder.com'">
                <div class="mt-3">
                    <h4 class="fw-bold mb-1">${title}</h4>
                    <p class="text-muted small">${director} | ${release_date}</p>
                    <p class="mt-2 text-secondary" style="font-size:0.9rem">${description}</p>
                    <span class="score-badge">⭐ Score: ${rt_score}</span>
                </div>
            </div>`;
    }

    async obtenerAleatorio() {
        const data = await this.obtenerDatos();
        if (!data || data.length === 0) return;

        const movie = data[Math.floor(Math.random() * data.length)];
        this.display.classList.remove('d-none');
        this.display.innerHTML = this.renderCard(movie);
    }
}

const ghibli = new GhibliRandomizer();
