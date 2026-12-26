// Povestea lui R3V3R5 — ploaie Matrix + pagini pentru fiecare capitol
document.addEventListener('DOMContentLoaded', () => {
    // --- Ploaia Matrix din fundal ---
    const canvas = document.createElement('canvas');
    canvas.className = 'matrix-rain';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const matrix = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%';
    const fontSize = 16;
    let drops = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const columns = Math.floor(canvas.width / fontSize);
        drops = Array.from({ length: columns }).fill(1);
    }

    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#0F0';
        ctx.font = `${fontSize}px monospace`;
        for (let i = 0; i < drops.length; i++) {
            const text = matrix[Math.floor(Math.random() * matrix.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    resize();
    window.addEventListener('resize', resize);
    setInterval(draw, 33);

    // --- Capitolele: fiecare zi are pagina ei ---
    const capitole = (window.CAPITOL || []).slice(); // cronologic
    const container = document.getElementById('capitole');
    const lista = document.getElementById('lista-capitole');
    const btnPoveste = document.getElementById('btn-poveste');
    const btnAtelier = document.getElementById('btn-atelier');
    const btnCapitole = document.getElementById('btn-capitole');
    const btnAnterior = document.getElementById('btn-anterior');
    const btnUrmator = document.getElementById('btn-urmator');

    let curent = capitole.length - 1; // implicit: cel mai nou capitol
    let vedere = 'poveste'; // 'poveste' sau 'atelier'

    function construiesteAtelier(u) {
        const sectiune = document.createElement('section');
        sectiune.className = 'atelier';

        const h3 = document.createElement('h3');
        h3.textContent = `🛠️ Atelierul zilei: ${u.titlu}`;
        sectiune.appendChild(h3);

        const intro = document.createElement('p');
        intro.textContent = u.intro;
        sectiune.appendChild(intro);

        const pre = document.createElement('pre');
        const code = document.createElement('code');
        code.textContent = u.cod;
        pre.appendChild(code);
        sectiune.appendChild(pre);

        const h4 = document.createElement('h4');
        h4.textContent = 'Cum funcționează, pas cu pas';
        sectiune.appendChild(h4);

        const ol = document.createElement('ol');
        for (const pas of u.explicatie) {
            const li = document.createElement('li');
            li.textContent = pas;
            ol.appendChild(li);
        }
        sectiune.appendChild(ol);

        const folosire = document.createElement('p');
        folosire.className = 'folosire';
        folosire.textContent = u.folosire;
        sectiune.appendChild(folosire);

        if (u.lectie) {
            const lectie = document.createElement('p');
            lectie.className = 'lectie';
            lectie.textContent = `🎓 Lecția profesorului: ${u.lectie}`;
            sectiune.appendChild(lectie);
        }
        return sectiune;
    }

    function afiseaza() {
        const capitol = capitole[curent];
        container.innerHTML = '';

        const article = document.createElement('article');
        article.className = 'capitol';

        const h2 = document.createElement('h2');
        h2.textContent = `${capitol.data} — Ziua ${capitol.ziua}: ${capitol.titlu}`;
        article.appendChild(h2);

        if (vedere === 'atelier' && capitol.unealta) {
            article.appendChild(construiesteAtelier(capitol.unealta));
        } else {
            vedere = 'poveste';
            for (const paragraf of capitol.paragrafe) {
                if (paragraf.startsWith('> ')) {
                    const quote = document.createElement('blockquote');
                    quote.textContent = paragraf.slice(2);
                    article.appendChild(quote);
                } else {
                    const p = document.createElement('p');
                    p.textContent = paragraf;
                    article.appendChild(p);
                }
            }
            if (capitol.unealta) {
                const buton = document.createElement('button');
                buton.type = 'button';
                buton.className = 'buton-atelier';
                buton.textContent = `🛠️ Deschide Atelierul Zilei ${capitol.ziua}: ${capitol.unealta.titlu}`;
                buton.addEventListener('click', () => { vedere = 'atelier'; sincronizeaza(); });
                article.appendChild(buton);
            }
            const urma = document.createElement('p');
            urma.className = 'va-urma';
            urma.textContent = '— Va urma —';
            article.appendChild(urma);
        }

        container.appendChild(article);

        btnPoveste.classList.toggle('activ', vedere === 'poveste');
        btnAtelier.classList.toggle('activ', vedere === 'atelier');
        btnAtelier.disabled = !capitol.unealta;
        btnAnterior.disabled = curent <= 0;
        btnUrmator.disabled = curent >= capitole.length - 1;

        // Butoanele cu toate capitolele
        lista.innerHTML = '';
        capitole.forEach((c, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.textContent = `Ziua ${c.ziua}: ${c.titlu}`;
            b.classList.toggle('activ', i === curent);
            b.addEventListener('click', () => {
                curent = i;
                vedere = 'poveste';
                lista.hidden = true;
                sincronizeaza();
            });
            lista.appendChild(b);
        });
    }

    function sincronizeaza() {
        const capitol = capitole[curent];
        const hash = `#ziua-${capitol.ziua}` + (vedere === 'atelier' ? '/atelier' : '');
        history.replaceState(null, '', hash);
        afiseaza();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Citim pagina din adresă: #ziua-1 sau #ziua-1/atelier
    const potrivire = location.hash.match(/^#ziua-(\d+)(\/atelier)?$/);
    if (potrivire) {
        const index = capitole.findIndex(c => c.ziua === Number(potrivire[1]));
        if (index >= 0) {
            curent = index;
            if (potrivire[2]) vedere = 'atelier';
        }
    }

    btnPoveste.addEventListener('click', () => { vedere = 'poveste'; sincronizeaza(); });
    btnAtelier.addEventListener('click', () => { vedere = 'atelier'; sincronizeaza(); });
    btnCapitole.addEventListener('click', () => { lista.hidden = !lista.hidden; });
    btnAnterior.addEventListener('click', () => {
        if (curent > 0) { curent--; vedere = 'poveste'; sincronizeaza(); }
    });
    btnUrmator.addEventListener('click', () => {
        if (curent < capitole.length - 1) { curent++; vedere = 'poveste'; sincronizeaza(); }
    });

    afiseaza();
});
