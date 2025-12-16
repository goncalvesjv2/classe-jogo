# Escrevendo as Classes de um Jogo

Desafio proposto pela **Digital Innovation One (DIO)**.

Este projeto foi desenvolvido como parte do desafio **"Escrevendo as Classes de um Jogo"**, com o objetivo de praticar conceitos fundamentais de lógica de programação utilizando JavaScript.  
Aqui foram aplicados conceitos como classes, objetos, construtores, métodos e estruturas condicionais, reforçando minha evolução no aprendizado da linguagem.  
O repositório apresenta a solução implementada durante a formação de Lógica de Programação da [DIO](https://www.dio.me).

## Objetivos

- Modelar uma classe `Hero` contendo as propriedades nome, idade e tipo.
- Implementar o método `atacar()` que exibe o ataque de acordo com o tipo de herói.
- Utilizar condicionais para definir o ataque de cada tipo:
  - **mago** usa magia  
  - **guerreiro** usa espada  
  - **monge** usa artes marciais  
  - **ninja** usa shuriken
- Instanciar objetos da classe e executar o método para demonstrar o comportamento.

## Lógica Utilizada

O projeto utiliza:

- **Classes e objetos** para representar heróis com características próprias.
- **Construtores** para inicializar cada instância da classe.
- **Métodos** para definir comportamentos, como o ataque.
- **Condicionais (`if/else`)** para diferenciar o tipo de ataque de cada herói.
- **Interpolação de strings** para gerar mensagens claras no console.

## Como executar o projeto localmente

### 1. Clone o repositório
Abra o terminal e digite:
```bash
git clone https://github.com/goncalvesjv2/classe-jogo.git
```

### 2. Acesse a pasta do projeto
```bash
cd classe-jogo
```

### 3. Abrir no VS Code 
```bash
code .
```

### 4. Verifique se o Node está instalado
```bash
node -v
```

### 5. Se o Node estiver instalado execute o arquivo
```bash
node index.js
```

### 6. Caso o Node não estiver instalado
Baixe e instale pelo site oficial: https://nodejs.org/

### 7. Execute novamente o código
Após instalar o Node, rode:
```bash
node index.js
```