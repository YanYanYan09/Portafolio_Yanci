// Vista ampliada de las imágenes de proyecto
const visor = document.createElement('dialog');
visor.className = 'visor';
visor.innerHTML = '<button class="visor-cerrar" aria-label="Cerrar">×</button><img alt="">';
document.body.appendChild(visor);
const visorImg = visor.querySelector('img');

document.querySelectorAll('.presentacion-imagen img, .paso img').forEach(img => {
    img.classList.add('ampliable');
    img.addEventListener('click', () => {
        visorImg.src = img.src;
        visorImg.alt = img.alt;
        visor.showModal();
    });
});

visor.addEventListener('click', e => {
    if (e.target !== visorImg) visor.close();
});
// YAN