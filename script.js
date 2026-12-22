
/* MENU NAVIGASI */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");
    });
});

/* ANIMASI SCROLL */

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

/* EFEK MENGETIK */

const typingElement = document.getElementById("typing");

const professions = [
    "Web Developer",
    "Software Developer",
    "PPLG Student"
];

let professionIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentText = professions[professionIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentText.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentText.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            professionIndex =
                (professionIndex + 1) % professions.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typeEffect();
} else {
    typingElement.textContent = professions[0];
}

/* DATA PROYEK */

const projects = {

    HTML: [
        {
            title: "Website Portofolio Pribadi",
            description: "Website pribadi untuk memperkenalkan identitas, keahlian, dan hasil karya menggunakan HTML.",
            technologies: ["HTML", "CSS", "JavaScript"]
        }
    ],

    CSS: [
        {
            title: "Desain Website Portofolio",
            description: "Membuat tampilan website modern, responsif, dan menarik menggunakan CSS.",
            technologies: ["CSS", "Responsive Design"]
        }
    ],

    JavaScript: [
        {
            title: "Interaksi Website",
            description: "Menambahkan fitur interaktif seperti navigasi, animasi, dan popup pada website.",
            technologies: ["JavaScript", "HTML", "CSS"]
        }
    ],

    PHP: [
        {
            title: "Company Profile",
            description: "Pengembangan website profil perusahaan dengan sistem backend dan database.",
            technologies: ["PHP", "MySQL"]
        }
    ],

    Laravel: [
        {
            title: "Company Profile PT Solusi Net Nusantara",
            description: "Website profil perusahaan yang menampilkan informasi perusahaan, layanan internet, galeri, kontak, serta halaman admin.",
            technologies: ["Laravel", "PHP", "Filament", "MySQL"]
        }
    ],

    Flutter: [
        {
            title: "Aplikasi Manajemen Data Siswa",
            description: "Aplikasi untuk mengelola data siswa yang memiliki fitur tambah, edit, hapus, dan pencarian data.",
            technologies: ["Flutter", "Dart", "Firebase"]
        }
    ]

};

/* MENAMPILKAN PROYEK */

const skillCards = document.querySelectorAll(".skill-card");

const projectModal = document.getElementById("projectModal");
const projectTitle = document.getElementById("projectTitle");
const projectList = document.getElementById("projectList");
const closeModalButton = document.getElementById("closeModal");
let lastFocusedElement = null;

skillCards.forEach(card => {

    card.addEventListener("click", () => {

        const skill = card.dataset.skill;

        showProjects(skill);

    });

});

function showProjects(skill) {
    lastFocusedElement = document.activeElement;

    const selectedProjects = projects[skill] || [];

    projectTitle.textContent = skill;

    projectList.innerHTML = "";

    if (selectedProjects.length === 0) {

        projectList.innerHTML = `
            <div class="empty-project">
                Belum ada proyek untuk keahlian ini.
            </div>
        `;

    } else {

        selectedProjects.forEach(project => {

            const technologyTags = project.technologies
                .map(tech => `<span>${tech}</span>`)
                .join("");

            projectList.innerHTML += `

                <div class="modal-project-card">

                    <div class="project-icon">
                        <i data-lucide="folder-code"></i>
                    </div>

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <div class="tags">
                        ${technologyTags}
                    </div>

                </div>

            `;

        });

    }

    projectModal.classList.add("active");

    document.body.style.overflow = "hidden";

    lucide.createIcons();
    closeModalButton.focus();

}

/* MENUTUP POPUP */

function closeProjects() {

    if (!projectModal.classList.contains("active")) {
        return;
    }

    projectModal.classList.remove("active");

    document.body.style.overflow = "auto";
    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }

}

document.getElementById("closeModal").addEventListener("click", closeProjects);

/* KLIK DI LUAR POPUP */

projectModal.addEventListener("click", function(event) {

    if (event.target === projectModal) {
        closeProjects();
    }

});

/* TUTUP POPUP DENGAN ESC */

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeProjects();
    }

    if (event.key === "Tab" && projectModal.classList.contains("active")) {
        const focusable = projectModal.querySelectorAll("button, a, [tabindex]:not([tabindex='-1'])");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});

/* NAVBAR AKTIF */

const sections = document.querySelectorAll("main section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});