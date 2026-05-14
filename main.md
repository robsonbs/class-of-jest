# Documentação Completa do Código Node.js

## Visão Geral

Este programa em Node.js:

1. Lê dois números digitados pelo usuário no terminal;
2. Converte os valores de texto para números inteiros;
3. Soma os dois números;
4. Exibe o resultado no console;
5. Encerra o programa.

O código utiliza o módulo nativo `readline` do Node.js para permitir interação via terminal.

---

# Código Totalmente Documentado

```javascript id="p3o91m"
// Importa o módulo readline do Node.js
// responsável por leitura e escrita no terminal.
const readLine = require('node:readline').createInterface({

    // Define a entrada de dados.
    // process.stdin representa o teclado.
    input: process.stdin,

    // Define a saída de dados.
    // process.stdout representa o terminal/console.
    output: process.stdout,
});



/**
 * Função responsável por somar dois números.
 * 
 * @param {number} num1 - Primeiro número
 * @param {number} num2 - Segundo número
 * @returns {number} Resultado da soma
 */
function soma(num1, num2) {

    // Retorna a soma dos valores
    return num1 + num2;
}



// Exibe uma pergunta no terminal
// e aguarda o usuário digitar um valor.
readLine.question("Digite um número: ", (num1) => {

    // Após o usuário responder a primeira pergunta,
    // faz uma segunda pergunta.
    readLine.question("Digite outro número: ", (num2) => {

        // Converte o texto digitado para número inteiro.
        num1 = parseInt(num1);
        num2 = parseInt(num2);

        // Exibe o resultado da soma.
        console.log("Resultado:", soma(num1, num2));

        // Fecha a interface readline
        // encerrando o programa.
        readLine.close();
    });
});
```

---

# Explicação Passo a Passo

# 1. Importação do módulo `readline`

```javascript id="a1r9zv"
const readLine = require('node:readline').createInterface({
    input: process.stdin,
    output: process.stdout,
});
```

## O que é `readline`?

`readline` é um módulo nativo do Node.js usado para:

* ler dados digitados no terminal;
* criar perguntas interativas;
* receber entradas do usuário.

---

## O que significa `createInterface()`?

Cria uma interface de comunicação entre:

| Propriedade | Função           |
| ----------- | ---------------- |
| `input`     | Entrada de dados |
| `output`    | Saída de dados   |

---

## `process.stdin`

```javascript id="jv8qpr"
input: process.stdin
```

Representa:

> o teclado do usuário.

Tudo digitado será lido pelo programa.

---

## `process.stdout`

```javascript id="2g5f8s"
output: process.stdout
```

Representa:

> o terminal onde as mensagens serão exibidas.

---

# 2. Criação da função `soma`

```javascript id="c0w8n4"
function soma(num1, num2) {
    return num1 + num2;
}
```

## Objetivo

Receber dois números e retornar a soma deles.

---

## Parâmetros

| Parâmetro | Descrição       |
| --------- | --------------- |
| `num1`    | Primeiro número |
| `num2`    | Segundo número  |

---

## `return`

```javascript id="8gnr6n"
return num1 + num2;
```

Devolve o resultado da soma para quem chamou a função.

---

# 3. Primeira pergunta ao usuário

```javascript id="5w4x7j"
readLine.question("Digite um número: ", (num1) => {
```

## Como funciona?

O programa:

1. exibe a mensagem;
2. espera o usuário digitar;
3. salva a resposta na variável `num1`.

---

## Exemplo

```text id="4t0rqj"
Digite um número: 10
```

O valor `"10"` será armazenado em `num1`.

⚠ Importante:

Mesmo digitando números, o valor recebido é uma STRING.

---

# 4. Segunda pergunta

```javascript id="j7vx2q"
readLine.question("Digite outro número: ", (num2) => {
```

Após responder a primeira pergunta:

* a segunda pergunta é exibida;
* a resposta é armazenada em `num2`.

---

# 5. Conversão de texto para número

```javascript id="dnx6ec"
num1 = parseInt(num1);
num2 = parseInt(num2);
```

## Por que converter?

Os valores recebidos do terminal são texto (`string`).

Exemplo:

```javascript id="l9e0u4"
"10" + "20"
```

Resultado:

```text id="6phl8x"
1020
```

Isso acontece porque strings são concatenadas.

---

## `parseInt()`

Converte texto para número inteiro.

Exemplo:

```javascript id="3jzw5k"
parseInt("10")
```

Resultado:

```text id="39vb03"
10
```

---

# 6. Exibição do resultado

```javascript id="7zz0vq"
console.log("Resultado:", soma(num1, num2));
```

## Fluxo

1. Chama a função `soma()`;
2. Passa os números convertidos;
3. Recebe o resultado;
4. Exibe no console.

---

## Exemplo

Entrada:

```text id="1c0z6q"
10
20
```

Saída:

```text id="kmtdkg"
Resultado: 30
```

---

# 7. Encerramento do programa

```javascript id="r9nl1u"
readLine.close();
```

Fecha a interface readline.

Sem isso:

* o terminal continuaria aguardando entrada;
* o programa não encerraria corretamente.

---

# Fluxo Completo do Programa

```text id="9k6v4r"
Início do programa
        ↓
Cria interface readline
        ↓
Pergunta o primeiro número
        ↓
Usuário digita
        ↓
Pergunta o segundo número
        ↓
Usuário digita
        ↓
Converte os valores para inteiro
        ↓
Executa a função soma()
        ↓
Mostra o resultado
        ↓
Fecha o readline
        ↓
Fim do programa
```

---

# Exemplo Real de Execução

## Terminal

```text id="w5o7n2"
Digite um número: 5
Digite outro número: 8
Resultado: 13
```

---

# Conceitos Aprendidos

Este código ensina:

* entrada de dados no terminal;
* uso do módulo `readline`;
* funções em JavaScript;
* parâmetros;
* retorno (`return`);
* callbacks;
* conversão de tipos;
* `parseInt`;
* interação com usuário;
* fluxo assíncrono básico.

---

# Entendendo Callbacks

Observe este trecho:

```javascript id="4h1y9m"
(num1) => {
```

Isso é uma:

> função callback.

Ela será executada somente quando o usuário responder.

---

## Fluxo Assíncrono

O Node.js:

* não trava esperando;
* executa a função depois da resposta.

Isso é chamado de:

> programação assíncrona.

---

# Possível Problema do Código

Se o usuário digitar texto:

```text id="c8a4zq"
abc
```

`parseInt("abc")` resulta em:

```text id="34zqmh"
NaN
```

Significa:

> Not a Number.

---

# Melhoria Recomendada

Validação de entrada:

```javascript id="w5z84x"
if (isNaN(num1) || isNaN(num2)) {
    console.log("Digite apenas números!");
}
```

---

# Versão Melhorada do Código

```javascript id="z6o9tk"
const readLine = require('node:readline').createInterface({
    input: process.stdin,
    output: process.stdout,
});

function soma(num1, num2) {
    return num1 + num2;
}

readLine.question("Digite um número: ", (num1) => {

    readLine.question("Digite outro número: ", (num2) => {

        num1 = parseInt(num1);
        num2 = parseInt(num2);

        // Validação
        if (isNaN(num1) || isNaN(num2)) {

            console.log("Erro: digite apenas números!");

        } else {

            console.log("Resultado:", soma(num1, num2));
        }

        readLine.close();
    });
});
```

---

# Como Executar

## 1. Salve o arquivo

```text id="5q3s2u"
app.js
```

---

## 2. Execute no terminal

```bash id="0g7j4l"
node app.js
```

---

# Resultado Esperado

```text id="t1y9vo"
Digite um número: 15
Digite outro número: 25
Resultado: 40
```
