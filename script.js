function inputBanyakData() {
    let nama = document.getElementById("nama").value;
    let jumlahPilihan = document.getElementById("jumlah").value;
    let container = document.getElementById("pilihan-container");

    // Error handling untuk input kosong 
    if (!nama || !jumlahPilihan || jumlahPilihan <= 0) {
        alert("Mohon masukkan nama dan jumlah pilihan yang valid!");
        return;
    }

    container.innerHTML = "";

    for (let i = 0; i < jumlahPilihan; i++) {
        let label = document.createElement("label");
        label.textContent = "Pilihan " + (i + 1) + " : ";

        let input = document.createElement("input");
        input.type = "text";
        input.placeholder = "<Teks Pilihan " + (i + 1) + ">";

        container.appendChild(label);
        container.appendChild(input);
    }

    let button = document.createElement("button");
    button.textContent = "OK";
    button.style.width = "80px";
    button.onclick = buatRadio;

    container.appendChild(button);
}

function buatRadio() {
    let container = document.getElementById("radio-container");
    let inputs = container.querySelectorAll(".pilihan-text");

    // Validasi apakah semua input teks pilihan sudah diisi 
    for (let input of inputs) {
        if (!input.value) {
            alert("Semua teks pilihan harus diisi!");
            return;
        }
    }

    container.innerHTML = "";
    container.style.marginTop = "20px";

    let labelPilihan = document.createElement("label");
    labelPilihan.textContent = "Pilihan : ";
    labelPilihan.style.color = "blue";

    container.appendChild(labelPilihan);
    container.appendChild(document.createElement("br"));

    inputs.forEach((input, index) => {
        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "pilihan";
        radio.value = input.value;

        let text = document.textContent("span");
        text.textContent = " " + input.value;
        container.appendChild(radio);
        container.appendChild(text);
        container.appendChild(document.createElement("br"));
    });

    let button = document.createElement("button");
    button.textContent = "OK";
    button.style.width = "80px";
    button.onclick = inputValidasiDataDanEmail;

    container.appendChild(button);
}

function inputValidasiDataDanEmail() {
    let container = document.getElementById("validasi-email-container");

    container.innerHTML = "";
    container.style.marginTop = "20px";

    let label = document.createElement("label");
    label.textContent = "Email :";

    let input = document.createElement("input");
    input.type = "text";
    input.id = "email";
    input.placeholder = "<teks Email@domain.com>";

    let button = document.createElement("button");
    button.textContent = "OK";
    button.style.width = "80px";
    button.onclick = outputData;

    container.appendChild(label);
    container.appendChild(input);
    container.appendChild(button);
}

function outputData() {
    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;
    let radios = document.getElementsByName("pilihan");
    let pilihanDipilih = "";

    // Pattern matching email sederhana 
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Format email tidak valid (contoh: nama@domain.com)!");
        return;
    }

    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            pilihanDipilih = radios[i].value;
        }
    }

    let inputs = document.querySelectorAll("#pilihan-container input");
    let daftarPilihan = [];
    inputs.forEach(input => {
        daftarPilihan.push(input.value + ", ");
    });

    let jumlah = daftarPilihan.length;

    document.getElementById("output").innerHTML =
        "Hallo, nama saya " + nama + "email " + email + " saya mempunyai sejumlah " + jumlah
        + "pilihan yaitu " + daftarPilihan + " dan saya memilih " + pilihanDipilih;
}