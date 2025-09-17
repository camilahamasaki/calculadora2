let display = document.getElementById('display');
let valorAtual = '';
let operadorAtual = null;
let primeiroNumero = null;
let esperandoNovoNumero = false;

function adicionarDigito(digito) {
    if (esperandoNovoNumero) {
        valorAtual = digito;
        esperandoNovoNumero = false;
    } else {
        if (valorAtual === '0') {
            valorAtual = digito;
        } else {
            valorAtual += digito;
        }
    }
    atualizarDisplay();
}

function adicionarPonto() {
    if (esperandoNovoNumero) {
        valorAtual = '0.';
        esperandoNovoNumero = false;
    } else if (!valorAtual.includes('.')) {
        valorAtual += '.';
    }
    atualizarDisplay();
}

function operador(proximoOperador) {
    const valor = parseFloat(valorAtual);

    if (operadorAtual && esperandoNovoNumero) {
        operadorAtual = proximoOperador;
        return;
    }

    if (primeiroNumero === null) {
        primeiroNumero = valor;
    } else if (operadorAtual) {
        const resultado = realizarCalculo[operadorAtual](primeiroNumero, valor);
        primeiroNumero = parseFloat(resultado.toFixed(7));
        display.textContent = primeiroNumero;
    }
    
    operadorAtual = proximoOperador;
    esperandoNovoNumero = true;
}

const realizarCalculo = {
    '/': (primeiro, segundo) => primeiro / segundo,
    '*': (primeiro, segundo) => primeiro * segundo,
    '-': (primeiro, segundo) => primeiro - segundo,
    '+': (primeiro, segundo) => primeiro + segundo,
};

function calcular() {
    if (operadorAtual === null || esperandoNovoNumero) {
        return;
    }
    const valor = parseFloat(valorAtual);
    const resultado = realizarCalculo[operadorAtual](primeiroNumero, valor);
    display.textContent = parseFloat(resultado.toFixed(7));
    
    primeiroNumero = null;
    operadorAtual = null;
    esperandoNovoNumero = true;
}

function limpar() {
    valorAtual = '0';
    operadorAtual = null;
    primeiroNumero = null;
    esperandoNovoNumero = false;
    atualizarDisplay();
}

function inverterSinal() {
    valorAtual = (parseFloat(valorAtual) * -1).toString();
    atualizarDisplay();
}

function porcentagem() {
    valorAtual = (parseFloat(valorAtual) / 100).toString();
    atualizarDisplay();
}

function atualizarDisplay() {
    display.textContent = valorAtual;
}
