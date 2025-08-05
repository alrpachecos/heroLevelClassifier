# Hero Level Classifier

Um sistema simples de classificação de níveis de heróis baseado na quantidade de XP (experiência) acumulada.

## 📋 Descrição

Este projeto implementa um sistema de classificação de níveis para heróis, onde o nível é determinado pela quantidade de XP que o herói possui. O sistema utiliza uma escala de níveis inspirada em jogos de RPG.

## 🎮 Sistema de Níveis

O sistema classifica os heróis nos seguintes níveis baseados na quantidade de XP:

```
|---------------|------------|
| Faixa de XP   | Nível      |
|---------------|------------|
| ≤ 1000        | Ferro      |
| 1001 - 2000   | Bronze     |
| 2001 - 5000   | Prata      |
| 6001 - 7000   | Ouro       |
| 7001 - 8000   | Platina    |
| 8001 - 9000   | Ascendente |
| 9001 - 10000  | Imortal    |
| > 10000       | Radiante   |

```

## 🚀 Como Usar

1. Clone o repositório:
```bash
git clone [URL_DO_REPOSITORIO]
cd heroLevelClassifier
```

2. Execute o arquivo JavaScript:
```bash
node index.js
```

3. O resultado será exibido no console:
```
O Herói de nome Batman está no nível de Ouro
```

## 📝 Exemplo de Uso

No arquivo `index.js`, você pode modificar as variáveis:

```javascript
let nameHero = "SeuHerói"; // Nome do herói
let quantityXp = 6750.00;   // Quantidade de XP
```

## 🛠️ Tecnologias Utilizadas

- **JavaScript** - Linguagem de programação
- **Node.js** - Runtime para execução

## 📁 Estrutura do Projeto

```
heroLevelClassifier/
├── index.js      # Código principal do classificador
└── README.md     # Documentação do projeto
```

## 🔧 Personalização

Para usar com diferentes heróis e níveis de XP:

1. Abra o arquivo `index.js`
2. Modifique as variáveis `nameHero` e `quantityXp`
3. Execute o script novamente

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

---
