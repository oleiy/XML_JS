function validate(form){
    var ok = true;
    var errors = document.getElementsByClassName("err");
    for (var i = 0; i < errors.length; i++){
        errors[i].innerHTML = "";
    }
    if(isWhiteSpace(form.imie.value) || isEmpty(form.imie.value)){
        showError("e_imie", "Podaj imię!");
        ok = false;
    }
    if(isWhiteSpace(form.nazwisko.value) || isEmpty(form.nazwisko.value)){
        showError("e_nazwisko", "Podaj nazwisko!");
        ok = false;
    }
    var dateReg = /^[0-9]{2}-[0-9]{2}-[0-9]{4}$/;
    if (!dateReg.test(form.data.value)){
        showError("e_data","Format: dd-mm-rrrr");
        ok = false;
    }
    var peselReg = /^[0-9]{11}$/;
    if (!peselReg.test(form.pesel.value)){
        showError("e_pesel", "Pesel musi zawierać 11 cyfr!")
    }
    if(ok) {
        form.submit();
    }
}

function isEmpty(str){
    return str.length == 0;
}

function isWhiteSpace(str) {
    var ws = "\t\n\r ";
    for (var i = 0; i<str.length; i++){
        if (ws.indexOf(str.charAt(i)) == -1){
            return false;
        }
    }
    return true;
}

function showError(id, msg){
    document.getElementById(id).innerHTML = msg;
    document.getElementById(id).style.color = "red";
}

function confirmClear(){
    return confirm("Czy na pewno chcesz wyczyścić formularz?")
}