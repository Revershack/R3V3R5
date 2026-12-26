// Ploaia Matrix din fundal
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.createElement('canvas');
    canvas.className = 'matrix-rain';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const matrix = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%';
    const fontSize = 16;
    let columns = 0;
    let drops = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        columns = Math.floor(canvas.width / fontSize);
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

    // Capitolele poveștii, cel mai nou primul
    const container = document.getElementById('capitole');
    const capitole = (window.CAPITOL || []).slice().reverse();
    for (const capitol of capitole) {
        const article = document.createElement('article');
        article.className = 'capitol';

        const h2 = document.createElement('h2');
        h2.textContent = `${capitol.data} — Ziua ${capitol.ziua}: ${capitol.titlu}`;
        article.appendChild(h2);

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

        // Atelierul zilei: unealta creată de R3V3R5, cu tutorial
        if (capitol.unealta) {
            const u = capitol.unealta;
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

            const lista = document.createElement('ol');
            for (const pas of u.explicatie) {
                const li = document.createElement('li');
                li.textContent = pas;
                lista.appendChild(li);
            }
            sectiune.appendChild(lista);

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

            article.appendChild(sectiune);
        }

        const urma = document.createElement('p');
        urma.className = 'va-urma';
        urma.textContent = '— Va urma —';
        article.appendChild(urma);

        container.appendChild(article);
    }
});
