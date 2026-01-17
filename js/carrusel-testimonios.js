// Botón flotante para volver al inicio
document.addEventListener('DOMContentLoaded', function() {
    const scrollBtn = document.createElement('button');
    scrollBtn.id = 'scroll-to-top';
    scrollBtn.title = 'Ir al inicio';
    scrollBtn.className = 'fixed bottom-20 right-6 z-50 bg-primary text-white rounded-full p-3 shadow-lg flex items-center justify-center text-xl hover:bg-blue-700 transition';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollBtn);
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    // Mostrar solo si se ha hecho scroll
    function toggleBtn() {
        if (window.scrollY > 200) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    }
    scrollBtn.style.display = 'none';
    window.addEventListener('scroll', toggleBtn);
    toggleBtn();
});
// Carrusel de testimonios con efecto shadow-drop y leer más

document.addEventListener('DOMContentLoaded', function() {
    const testimonials = [
        {
            nombre: 'Ana Pérez',
            foto: 'imagenes/ana.jpg',
            rol: 'Estudiante de Matemáticas',
            texto: 'Los cursos de matemáticas me ayudaron a comprender conceptos complejos de manera sencilla y práctica. Recomiendo mucho profesor william Lozano para quienes quieren aprender desde cero y avanzar a su ritmo.'
        },
        {
            nombre: 'Juan Córdoba',
            foto: 'imagenes/juan.jpg',
            rol: 'Estudiante de Informática',
            texto: 'Aprendí React y Node.js con estos curso. Las explicaciones son claras y los ejercicios prácticos fueron efectivos. El acompañamiento del profesor William es excelente y siempre está atento a resolver dudas.'
        },
        {
            nombre: 'María López',
            foto: 'imagenes/maria.jpg',
            rol: 'Estudiante de Química',
            texto: 'El curso de química me ayudó a repasar conceptos fundamentales en cuarto año. El acompañamiento del profesor William es excelente y siempre está atento a resolver dudas. Además el material es actualizado y los ejemplos son muy útiles para el aprendizaje.'
        }
    ];

    let current = 0;
    const card = document.getElementById('testimonial-card');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');

    function renderCard(idx) {
        const t = testimonials[idx];
        let texto = t.texto;
        let showReadMore = false;
        // Limitar a 3 líneas (aprox 150 caracteres)
        if (texto.length > 150) {
            texto = texto.substring(0, 150) + '...';
            showReadMore = true;
        }
        card.innerHTML = `
            <div class="bg-gray-50 p-6 rounded-xl shadow-lg shadow-blue-200 transition-shadow duration-300 relative">
                <div class="flex items-center mb-4">
                    <img src="${t.foto}" alt="${t.nombre}" class="w-14 h-14 rounded-full object-cover mr-4 border-2 border-primary shadow-md">
                    <div>
                        <h4 class="font-bold">${t.nombre}</h4>
                        <p class="text-gray-600 text-sm">${t.rol}</p>
                    </div>
                </div>
                <p class="text-gray-700" id="testimonial-text">${texto}</p>
                ${showReadMore ? '<button id="read-more" class="text-primary mt-2 underline">leer más... -&gt;</button>' : ''}
                <div class="flex justify-between mt-6">
                    <button id="testimonial-prev" class="bg-primary text-white rounded-full p-2 shadow-md hover:bg-blue-700 transition" style="visibility:${idx === 0 ? 'hidden':'visible'}">
                        <i class="fas fa-arrow-left"></i>
                    </button>
                    <button id="testimonial-next" class="bg-primary text-white rounded-full p-2 shadow-md hover:bg-blue-700 transition" style="visibility:${idx === testimonials.length-1 ? 'hidden':'visible'}">
                        <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
        // Leer más
        const readMoreBtn = document.getElementById('read-more');
        if (readMoreBtn) {
            readMoreBtn.addEventListener('click', function() {
                document.getElementById('testimonial-text').textContent = t.texto;
                readMoreBtn.style.display = 'none';
            });
        }
        // Botones carrusel
        document.getElementById('testimonial-prev').addEventListener('click', function() {
            if (current > 0) {
                current--;
                renderCard(current);
            }
        });
        document.getElementById('testimonial-next').addEventListener('click', function() {
            if (current < testimonials.length-1) {
                current++;
                renderCard(current);
            }
        });
    }
    renderCard(current);
});
