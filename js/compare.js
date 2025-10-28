
//car
let carArr = [];

class Car {


    constructor(nome, preco, alturaCacamba, alturaVeiculo, alturaSolo, capacidadeCarga, motor, potencia, volumeCacamba, roda, image) {
        this._nome = nome; this._preco = preco; this._alturaCacamba = alturaCacamba; this._alturaVeiculo = alturaVeiculo; this._alturaSolo = alturaSolo;
        this._capacidadeCarga = capacidadeCarga; this._motor = motor; this._potencia = potencia; this._volumeCacamba = volumeCacamba;
        this._roda = roda; this._image = image;
    }
}

// search on array if exist carClass returning 1 if not return -1
function GetCarArrPosition(arr, carClass) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]._nome === carClass._nome)
            return i;
    }
    return -1;
}

function SetCarToCompare(el, carClass) {

    if (carClass instanceof Car) {
        if (el.checked) {
            carArr.push(carClass);
        } else {
            carArr.pop();
        }
    } else {
        throw "You need set a Car Class";
    }
}

function ShowCompare() {

    if (!(carArr.length === 2)) {
        alert("Precisa marcar 2 carros para apresentar a comparação");
        return;
    }

    UpdateCompareTable();
    document.getElementById("compare").style.display = "block";
}

function HideCompare() {
    document.getElementById("compare").style.display = "none";
}

function UpdateCompareTable() {
    
    const map = {
        modelo: "_nome",
        preco: "_preco",
        alturacacamba: "_alturaCacamba",
        alturaveiculo: "_alturaVeiculo",
        alturasolo: "_alturaSolo",
        capacidadecarga: "_capacidadeCarga",
        motor: "_motor",
        potencia: "_potencia",
        volumecacamba: "_volumeCacamba",
        roda: "_roda",
        image: "_image"
    };

    for (let i = 0; i < 2; i++) {
        const car = carArr[i];

        for (const id in map) {
            const atribute = map[id];
            const element = document.getElementById(`compare_${id}_${i}`);
            if (!element) continue;

            if (id === "image") {
                element.innerHTML = `<img src="${car[atribute]}" width=200px>`;
            } else if (id === "preco") {
                element.textContent = `R$ ${car[atribute]}`;
            } else {
                element.textContent = car[atribute];
            }
        }
    }
}


