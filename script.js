
/* MENU MOBILE */
const toggle = document.getElementById("toggle");
const menu = document.getElementById("menu");

toggle.onclick = () => menu.classList.toggle("show");

menu.querySelectorAll("a").forEach(link => {
    link.onclick = () => menu.classList.remove("show");
});

/* FILTER DAN PENCARIAN */
const buttons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");
const search = document.getElementById("search");

let category = "Semua";

function filterData() {
    let count = 0;

    cards.forEach(card => {
        const matchCategory = category === "Semua" ||
            card.dataset.category === category;

        const matchSearch = card.innerText.toLowerCase()
            .includes(search.value.toLowerCase());

        card.hidden = !(matchCategory && matchSearch);

        if (!card.hidden) count++;
    });

    document.getElementById("empty").hidden = count > 0;
}

buttons.forEach(button => {
    button.onclick = () => {
        buttons.forEach(b => b.classList.remove("active"));
        button.classList.add("active");
        category = button.dataset.filter;
        filterData();
    };
});

search.oninput = filterData;

/* FORM PERTANYAAN */
document.getElementById("form").onsubmit = function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const topik = document.getElementById("topik").value;
    const pesan = document.getElementById("pesan").value.trim();

    if (
        nama.length < 3 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !topik ||
        pesan.length < 10
    ) {
        alert("Periksa kembali data yang kamu masukkan!");
        return;
    }

    document.getElementById("hasil").textContent =
        "Terima kasih " + nama + "! Pertanyaan berhasil dikirim (simulasi).";

    this.reset();
};
