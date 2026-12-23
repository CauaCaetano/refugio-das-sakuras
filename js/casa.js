// A flor gira pelo caminho mais curto até a pétala tocada ficar em cima.
const f = document.querySelector('.s-flor');
if (f) { const ps = [...f.querySelectorAll('button')], t = [...document.querySelectorAll('.s-falas p')]; let g = 0; ps.forEach((p, i) => p.addEventListener('click', () => { let v = -i * 72; v += Math.round((g - v) / 360) * 360; g = v; f.style.setProperty('--g', g + 'deg'); ps.forEach(x => x.classList.toggle('on', x === p)); t.forEach((x, n) => x.classList.toggle('on', n === i)); })); }
