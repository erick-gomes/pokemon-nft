// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract PokemonNFT is ERC721 {
    struct Pokemon {
        string name;
        string img;
        uint level;
    }
    Pokemon[] public pokemons;
    address public gameOwner;

    constructor() ERC721("Pokemon Star", "PKS") {
        gameOwner = msg.sender;
    }

    modifier onlyOwnerOf(uint monsterId) {
        require(ownerOf(monsterId) == msg.sender);
        _;
    }

    function battle(
        uint atackingPokemon,
        uint defendingPokemon
    ) public onlyOwnerOf(atackingPokemon) {
        Pokemon storage atacker = pokemons[atackingPokemon];
        Pokemon storage defender = pokemons[defendingPokemon];

        if (atacker.level >= defender.level) {
            atacker.level += 2;
            defender.level += 1;
        } else {
            atacker.level += 1;
            defender.level += 2;
        }
    }

    function createNewPokemon(
        string memory name,
        address to,
        string memory img
    ) public {
        require(
            gameOwner == msg.sender,
            unicode"Somente o dono do jogo pode criar novos pókemons."
        );
        uint id = pokemons.length;
        pokemons.push(Pokemon(name, img, 1));
        _safeMint(to, id);
    }
}
