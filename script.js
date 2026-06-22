window.onbeforeunload = function () {
    window.scrollTo(0, 0);
}

document.addEventListener("DOMContentLoaded", () => {
    // 1. GSAP Initialization & Timeline
    gsap.registerPlugin();
    const tl = gsap.timeline({
        onComplete: () => {
            document.body.classList.remove('no-transitions');
        }
    });

    // Animasi masuk untuk Header
    tl.from("header", {
        y: -40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    })
        // Animasi masuk untuk Judul Kategori (Staggered)
        .from(".section-title", {
            x: -30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.2,
            ease: "power2.out"
        }, "-=0.4")
        // Animasi masuk untuk Git Cards (Staggered up)
        .from(".git-card", {
            y: 40,
            opacity: 0,
            duration: 0.7,
            stagger: 0.05,
            ease: "back.out(1.2)"
        }, "-=0.6");

    // 2. Logic Copy to Clipboard
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const codeToCopy = btn.getAttribute('data-code');

            navigator.clipboard.writeText(codeToCopy).then(() => {
                const iconSVG = btn.querySelector('svg');
                const originalPath = iconSVG.innerHTML;

                // Ubah SVG menjadi icon centang (Checkmark) sementara
                iconSVG.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />`;

                // Ubah warna menjadi hijau success
                btn.classList.add('text-emerald-500');
                btn.classList.remove('text-slate-400');

                // Kembalikan ke icon awal setelah 2 detik
                setTimeout(() => {
                    iconSVG.innerHTML = originalPath;
                    btn.classList.remove('text-emerald-500');
                    btn.classList.add('text-slate-400');
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    });
});