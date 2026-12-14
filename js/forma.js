function kontrolloLogin() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const gabim = document.getElementById("gabimLogin");

    if (email == "" || password == "") {
        gabim.innerText = "Ju lutem plotesoni te gjitha fushat.";
        return false;
    }

    alert("Miresevini ne SportZone!");
    return true;
}

function kontrolloRegister() {
    const emri = document.getElementById("emri").value;
    const mbiemri = document.getElementById("mbiemri").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const password2 = document.getElementById("password2").value;
    const sporti = document.getElementById("sporti").value;
    const kushtet = document.getElementById("kushtet").checked;
    const gabim = document.getElementById("gabimRegister");

    if (emri == "" || mbiemri == "" || email == "" || password == "") {
        gabim.innerText = "Ju lutem plotesoni te gjitha fushat.";
        return false;
    }

    if (password.length < 6) {
        gabim.innerText = "Fjalekalimi duhet te kete te pakten 6 karaktere.";
        return false;
    }

    if (password != password2) {
        gabim.innerText = "Fjalekalimet nuk perputhen.";
        return false;
    }

    if (sporti == "") {
        gabim.innerText = "Ju lutem zgjidhni nje sport.";
        return false;
    }

    if (!kushtet) {
        gabim.innerText = "Duhet te pajtoheni me kushtet.";
        return false;
    }

    alert("Llogaria u krijua me sukses, " + emri + "!");
    return true;
}
