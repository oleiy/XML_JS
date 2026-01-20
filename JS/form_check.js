function isEmpty(str) {
    return str.length == 0;
}

function isWhiteSpace(str) {
    var ws = "\t\n\r ";
    for (var i = 0; i < str.length; i++) {
        var c = str.charAt(i);
        if (ws.indexOf(c) == -1) {
            return false;
        }
    }
    return true;
}

function checkString(str, msg) {
    if (isWhiteSpace(str) || isEmpty(str)) {
        alert(msg);
        return false;
    }
    return true;
}

function checkEmail(str) {
    if (isWhiteSpace(str) || isEmpty(str)) {
        alert("Podaj e-mail!");
        return false;
    }
    var at = str.indexOf("@");
    if (at < 1) {
        alert("Nieprawidłowy e-mail (brak @)!");
        return false;
    }
    var l = -1;
    for (var i = 0; i < str.length; i++) {
        var c = str.charAt(i);
        if (c == ".") l = i;
    }
    if ((l < (at + 2)) || (l == str.length - 1)) { 
        alert("Nieprawidłowy e-mail (błędna kropka)!");
        return false;
    }
    return true;
}

function checkEmailRegEx(str){
    var email = /[a-zA-Z_0-9\.]+@[a-zA-Z_0-9\.]+\.[a-zA-Z][a-zA-Z]+/;
    if (email.test(str))
        return true;
    else
        alert("Podaj właściwy e-mail")
}

function validate(form) {
    return (
        checkStringAndFocus(form.elements["imie"], 'Błędne imię') &&
        checkString(form.elements["nazwisko"].value, 'Błędne nazwisko') &&
        //checkString(form.elements["nazwisko_p"].value, 'Błędne nazwisko panieńskie') &&
        checkEmailRegEx(form.elements["email"].value) && 
        checkZIPCodeRegEx(form.elements["kod"]) &&
        checkString(form.elements["ulica"].value, 'Błędna ulica') &&
        checkString(form.elements["miasto"].value, 'Błędne miasto')
    );
}

function checkStringAndFocus (obj, msg){
    var str = obj.value
    var errorFieldName = "e_" + obj.name;
    if ( isWhiteSpace (str) || isEmpty (str) ){
        document.getElementById (errorFieldName) . innerHTML = msg
        startTimer(errorFieldName)
        obj . focus ()
        return false
    } else {
    return true
    }
}

errorField = "";
function startTimer(fName){
    errorField = fName;
    window.setTimeout("clearError(errorField)", 5000);
}
function clearError(objName){
    document.getElementById(objName).innerHTML="";
}

function showElement(e,e2){
    document.getElementById(e).style.visibility='visible';
    document.getElementById(e2).style.visibility='visible';
}
function hideElement(e,e2){
    document.getElementById(e).style.visibility='hidden';
    document.getElementById(e2).style.visibility='hidden';
}

function checkZIPCodeRegEx (e){

var ZIPcode = /^[0-9]{2}-[0-9]{3}$/;
    if (ZIPcode.test (e.value) ){
        document.getElementById ("kod") . innerHTML = "OK";
        document.getElementById ("kod") . className = "green";
    return true;
    } else {
        document.getElementById ("kod") . innerHTML = "Źle";
        document.getElementById ("kod") . className = "red";
        return false;
    }
}

function alterRows(i, e){
    if(e){
        if (i % 2 == 1){
            e.setAttribute("style", "background-color: Aqua;");
        }
        e = e.nextSibling;
        while (e && e.nodeType != 1) {
            e = e.nextSibling;
        }
        alterRows(++i, e);
    }
}

