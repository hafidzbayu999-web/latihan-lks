const wadah = document.getElementById('wadah-kotak');

for (let i = 1; i <= 9; i++) {
    const kotak = document.createElement('div');
    kotak.className = 'kotak';
    kotak.textContent = i;

    kotak.onclick = function() {
        alert("anda menekan tombol " + i);
    };

    wadah.appendChild(kotak);
}