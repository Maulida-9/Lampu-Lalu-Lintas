document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('switch');
    const ket = document.getElementById('ket');

    // Lampu
    const lampMerah = document.getElementById('lamp-merah');
    const lampKuning = document.getElementById('lamp-kuning');
    const lampHijau = document.getElementById('lamp-hijau');

    function render() {
        const warna = select.value;

        // Update teks sesuai warna lampu
        if (warna === "Hijau") {
            ket.textContent = "Berjalan";
        } else if (warna === "Kuning") {
            ket.textContent = "Bersiap";
        } else {
            ket.textContent = "Berhenti";
        }

        // Reset lampu
        lampMerah.classList.remove("active");
        lampKuning.classList.remove("active");
        lampHijau.classList.remove("active");

        // Nyalakan lampu yang dipilih
        if (warna === "Merah") lampMerah.classList.add("active");
        if (warna === "Kuning") lampKuning.classList.add("active");
        if (warna === "Hijau") lampHijau.classList.add("active");
    }

    select.addEventListener('change', render);
    render();
});