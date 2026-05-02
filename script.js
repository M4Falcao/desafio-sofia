document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('passphrase-input');
    const errorMessage = document.getElementById('error-message');
    const successMessage = document.getElementById('success-message');
    const gallery = document.getElementById('image-gallery');

    const PASSPHRASE = "0c0m_am0r_d3m4teu5p4raso";
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            const imageThresholds = [];
            let currentLength = 0;
            for (let item of data) {
                currentLength += item.trecho.length;
                imageThresholds.push(currentLength);
            }

            const images = data.map(item => item.imagem);
            const imageTexts = data.map(item => item.texto);
            const modal = document.getElementById('image-modal');
            const modalImg = document.getElementById('modal-img');
            const modalText = document.getElementById('modal-text');
            const closeBtn = document.querySelector('.close-btn');

            let currentImageIndex = 0;

            input.addEventListener('input', (e) => {
                const value = e.target.value;

                // If the user deleted something, we might need to hide images.
                // For simplicity, let's just re-evaluate everything on each input change.

                // Check if the current value matches the prefix of the passphrase
                if (value.length > 0 && !PASSPHRASE.startsWith(value)) {
                    // Typing wrong character
                    errorMessage.classList.remove('hidden');
                    // Remove the wrong character
                    input.value = value.slice(0, -1);
                    return;
                }

                errorMessage.classList.add('hidden');

                // Determine how many images should be visible
                let targetImageCount = 0;
                for (let i = 0; i < imageThresholds.length; i++) {
                    if (value.length >= imageThresholds[i]) {
                        targetImageCount = i + 1;
                    }
                }

                // Add missing images
                while (currentImageIndex < targetImageCount) {
                    const img = document.createElement('img');
                    img.src = images[currentImageIndex];
                    img.className = 'gallery-img';
                    img.alt = 'Y2K Memory';
                    // Randomize slightly the rotation for a chaotic cute feel
                    const rot = (Math.random() * 20 - 10).toFixed(1);
                    img.style.setProperty('--target-rot', `${rot}deg`);
                    img.style.cursor = 'pointer';

                    // Modal click event
                    const index = currentImageIndex;
                    img.addEventListener('click', () => {
                        modalImg.src = images[index];
                        modalText.textContent = imageTexts[index];
                        modal.classList.remove('hidden');
                    });

                    gallery.appendChild(img);
                    currentImageIndex++;
                }

                // Remove extra images if user backspaced
                while (currentImageIndex > targetImageCount) {
                    gallery.removeChild(gallery.lastChild);
                    currentImageIndex--;
                }

                // Check for success
                if (value === PASSPHRASE) {
                    input.disabled = true;
                    successMessage.classList.remove('hidden');

                    // Create some confettis or hearts falling
                    createHearts();
                }
            });

            function createHearts() {
                for (let i = 0; i < 30; i++) {
                    setTimeout(() => {
                        const heart = document.createElement('div');
                        heart.innerHTML = ['💖', '✨', '🌸', '🧸'][Math.floor(Math.random() * 4)];
                        heart.style.position = 'fixed';
                        heart.style.left = Math.random() * 100 + 'vw';
                        heart.style.top = '-50px';
                        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
                        heart.style.zIndex = '9999';
                        heart.style.pointerEvents = 'none';
                        heart.style.transition = 'transform 3s linear, top 3s linear, opacity 3s linear';

                        document.body.appendChild(heart);

                        // Trigger animation
                        requestAnimationFrame(() => {
                            heart.style.top = '100vh';
                            heart.style.transform = `rotate(${Math.random() * 360}deg)`;
                            heart.style.opacity = '0';
                        });

                        setTimeout(() => {
                            heart.remove();
                        }, 3000);
                    }, i * 100);
                }
            }

            // Modal closing logic
            closeBtn.addEventListener('click', () => {
                modal.classList.add('hidden');
            });

            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.add('hidden');
                }
            });

            // Close modal on Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                    modal.classList.add('hidden');
                }
            });

        })
        .catch(e => {
            console.error("Erro ao carregar os dados:", e);
        });
});
