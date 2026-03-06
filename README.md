# Pokemon NFT

Um jogo blockchain de NFTs de Pokémon construído com Solidity e Hardhat. Cada Pokémon é um token ERC721 único que pode batalhar e evoluir.

## 📝 Sobre o Projeto

Este projeto implementa um contrato inteligente que permite:

- Criar Pokémons únicos como NFTs
- Realizar batalhas entre Pokémons
- Sistema de níveis que aumenta conforme as batalhas
- Armazenamento de imagens via IPFS

## 🎮 Funcionalidades

- **Criação de Pokémons**: O dono do jogo pode criar novos Pokémons com nome, imagem e nível inicial
- **Sistema de Batalhas**: Donos de Pokémons podem batalhar com outros jogadores
- **Evolução por Nível**: Pokémons ganham níveis após cada batalha (vencedor +2, perdedor +1)
- **NFT Padrão ERC721**: Compatível com wallets e marketplaces que suportam o padrão

## 🚀 Tecnologias

- **Solidity** ^0.8.28
- **Hardhat** 3.x
- **OpenZeppelin Contracts** (ERC721)
- **TypeScript**
- **Ethers.js** v6
- **Mocha** para testes

## 📦 Instalação

```bash
# Instalar dependências
npm install
```

## 🛠️ Desenvolvimento

### Compilar o Contrato

```bash
npx hardhat compile
```

### Executar Testes

```bash
npx hardhat test
```

### Deploy Local

```bash
# Terminal 1 - Iniciar rede local
npx hardhat node

# Terminal 2 - Deploy
npx hardhat run scripts/deploy.ts --network localhost
```

## 📋 Estrutura do Contrato

### PokemonNFT.sol

```solidity
struct Pokemon {
    string name;   // Nome do Pokémon
    string img;    // URL da imagem (IPFS)
    uint level;    // Nível atual
}
```

### Funções Principais

- `createNewPokemon(name, to, img)` - Cria um novo Pokémon (apenas dono do jogo)
- `battle(atackingPokemon, defendingPokemon)` - Realiza uma batalha entre dois Pokémons

## 📁 Estrutura do Projeto

```
├── contracts/          # Contratos Solidity
│   └── PokemonNFT.sol
├── scripts/           # Scripts de deploy
│   └── deploy.ts
├── test/             # Testes automatizados
│   └── PokemonNFT.test.ts
├── hardhat.config.ts # Configuração do Hardhat
└── package.json      # Dependências
```

## 🎯 Como Usar

1. **Implantar o contrato** em uma rede (local ou testnet)
2. **Criar Pokémons** usando a função `createNewPokemon`
3. **Batalhar** entre Pokémons usando a função `battle`
4. **Acompanhar níveis** e evolução dos seus Pokémons
