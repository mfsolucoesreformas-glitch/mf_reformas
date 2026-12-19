document.addEventListener("DOMContentLoaded", () => {
    // Atualiza o ano no rodapé automaticamente
    const anoSpan = document.getElementById("ano-atual");
    if (anoSpan) {
        anoSpan.textContent = new Date().getFullYear();
    }

    // Lightbox (ampliação de fotos da galeria e orçamentos)
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");
    const clickableItems = document.querySelectorAll(".gallery-item, .budget-item");

    const abrirLightbox = (item) => {
        const img = item.querySelector("img");
        const caption = item.querySelector("figcaption");
        if (!img) return;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = caption ? caption.textContent : "";
        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");
    };

    const fecharLightbox = () => {
        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");
        lightboxImg.src = "";
    };

    clickableItems.forEach((item) => {
        item.addEventListener("click", () => abrirLightbox(item));
        item.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                abrirLightbox(item);
            }
        });
    });

    lightboxClose.addEventListener("click", fecharLightbox);

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            fecharLightbox();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("active")) {
            fecharLightbox();
        }
    });


    // Botão Voltar ao Topo
    const btnTopo = document.getElementById("btn-topo");
    if (btnTopo) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                btnTopo.classList.add("show");
            } else {
                btnTopo.classList.remove("show");
            }
        });
    }
});