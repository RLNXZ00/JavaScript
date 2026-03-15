function inputBanyakData() {
    let nama = document.getElementById("nama").value;
    let jumlahPilihan = document.getElementById("jumlah").value;
    let container = document.getElementById("pilihan-container");

    // Error handling untuk input kosong 
    if (!nama || !jumlahPilihan || jumlahPilihan <= 0) {
        alert("Mohon masukkan nama dan jumlah pilihan yang valid!");
        return;
    }

    if (isNaN(jumlahPilihan) || jumlahPilihan <= 0) {
        alert("Masukkan jumlah pilihan berupa angka dan lebih dari 0!");
        return;
    }

    container.innerHTML = "";

    for (let i = 0; i < jumlahPilihan; i++) {
        let label = document.createElement("label");
        label.textContent = "Pilihan " + (i + 1) + " : ";

        let input = document.createElement("input");
        input.className = "pilihan-text"; 
        input.type = "text";
        input.placeholder = "<Teks Pilihan " + (i + 1) + ">";

        container.appendChild(label);
        container.appendChild(input);
    }

    let button = document.createElement("button");
    button.textContent = "OK";
    button.style.width = "80px";
    button.onclick = cekPilihan;

    container.appendChild(button);
}

function cekPilihan() {
    let inputs = document.querySelectorAll(".pilihan-text");

    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() === "") {
            alert("Semua pilihan harus diisi!");
            return;
        }
    }

    buatRadio();
}

function buatRadio() {
    let containerInput = document.getElementById("pilihan-container");
    let inputs = containerInput.querySelectorAll(".pilihan-text");
    let containerRadio = document.getElementById("radio-container");

    containerRadio.innerHTML = "";
    containerRadio.style.marginTop = "20px";

    let labelPilihan = document.createElement("label");
    labelPilihan.textContent = "Pilihan : ";

    containerRadio.appendChild(labelPilihan);
    containerRadio.appendChild(document.createElement("br"));

    inputs.forEach((input, index) => {
        let row = document.createElement("div");
        row.style.display = "flex";
        row.style.alignItems = "center";
        row.style.gap = "10px";
        row.style.margin = "5px 0";

        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "pilihan";
        radio.value = input.value;
        radio.id = "radio-" + index;

        let label = document.createElement("label");
        label.setAttribute("for", "radio-" + index);
        label.textContent = input.value;

        row.appendChild(radio);
        row.appendChild(label);
        containerRadio.appendChild(row);
    });

    let button = document.createElement("button");
    button.textContent = "OK";
    button.style.width = "80px";
    button.style.marginTop = "10px";
    button.onclick = inputValidasiDataDanEmail;

    containerRadio.appendChild(button);
}

function inputValidasiDataDanEmail() {
    let container = document.getElementById("email-container");

    container.innerHTML = "";
    container.style.marginTop = "20px";

    let label = document.createElement("label");
    label.textContent = "Email :";
    label.style.marginRight = "15px";

    let input = document.createElement("input");
    input.type = "text";
    input.id = "email";
    input.placeholder = "<teks Email@domain.com>";
    input.style.marginRight = "15px";

    let button = document.createElement("button");
    button.textContent = "OK";
    button.style.width = "80px";
    button.style.marginTop = "20px";
    button.onclick = outputData;

    container.appendChild(label);
    container.appendChild(input);
    container.appendChild(document.createElement("br"));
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
        daftarPilihan.push(input.value);
    });

    let jumlah = daftarPilihan.length;

    document.getElementById("output").innerHTML =
        "Hallo, nama saya " + nama + ", email " + email + ", saya mempunyai sejumlah " + jumlah
        + " pilihan yaitu " + daftarPilihan.join(", ") + ", dan saya memilih " + pilihanDipilih;
}