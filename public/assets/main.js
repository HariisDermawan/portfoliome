document.getElementById("year").textContent = new Date().getFullYear();
const btnProject = document.getElementById("btnProject");
const extra = document.querySelectorAll(".extra");

let show = false;

if (btnProject) {
    btnProject.addEventListener("click", () => {
        show = !show;

        extra.forEach(el => {
            el.classList.toggle("hidden");
        });

        btnProject.innerText = show ? "Sembunyikan Projects ↑" : "Lihat Semua Projects →";
    });
}
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
const icon = document.getElementById('menu-icon');
const navbar = document.getElementById('navbar');

let open = false;

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        open = !open;

        menu.classList.toggle('hidden');
        if (open) {
            menu.classList.add('bg-white/10', 'backdrop-blur-lg');
        } else {
            menu.classList.remove('bg-white/10', 'backdrop-blur-lg');
        }
        icon.innerHTML = open
            ? `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />`
            : `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />`;
    });
}

window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (open) return;

    if (window.scrollY > 50) {
        navbar.classList.add('backdrop-blur-lg', 'bg-white/10');
    } else {
        navbar.classList.remove('backdrop-blur-lg', 'bg-white/10');
    }
});

function openPopup() {
    document.getElementById("popup").classList.remove("hidden");
}

function closePopup() {
    document.getElementById("popup").classList.add("hidden");
}

const filterBtns = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        projects.forEach(project => {
            const category = project.getAttribute('data-category');
            if (filterValue === 'all' || category === filterValue) {
                project.style.display = 'block';
                setTimeout(() => {
                    project.style.opacity = '1';
                    project.style.transform = 'scale(1)';
                }, 10);
            } else {
                project.style.opacity = '0';
                project.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    project.style.display = 'none';
                }, 300);
            }
        });
    });
});

function openModal(e) {
    e.preventDefault();
    document.getElementById('devModal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('devModal').classList.add('hidden');
}

window.onclick = function (e) {
    const modal = document.getElementById('devModal');
    if (e.target === modal) {
        closeModal();
    }
}

function openPopup() {
    document.getElementById('popup').classList.remove('hidden');
}

function closePopup() {
    document.getElementById('popup').classList.add('hidden');
}

document.getElementById('popup').addEventListener('click', function (e) {
    if (e.target === this) {
        closePopup();
    }
});
