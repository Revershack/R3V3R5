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

        const urma = document.createElement('p');
        urma.className = 'va-urma';
        urma.textContent = '— Va urma —';
        article.appendChild(urma);

        container.appendChild(article);
    }
});
