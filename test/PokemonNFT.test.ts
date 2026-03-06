import { expect } from "chai";
import hre from "hardhat";

describe("PokemonNFT", function () {
    async function deployPokemonNFTFixture() {
        const connection = await hre.network.connect();
        const ethers = connection.ethers;

        const [gameOwner, player1, player2] = await ethers.getSigners();
        const pokemonNFT = await ethers.deployContract("PokemonNFT");
        await pokemonNFT.waitForDeployment();

        return { pokemonNFT, ethers, gameOwner, player1, player2 };
    }

    describe("Deploy", function () {
        it("Deve retornar o nome correto do token", async function () {
            const { pokemonNFT } = await deployPokemonNFTFixture();
            expect(await pokemonNFT.name()).to.equal("Pokemon Star");
        });

        it("Deve retornar o símbolo correto do token", async function () {
            const { pokemonNFT } = await deployPokemonNFTFixture();
            expect(await pokemonNFT.symbol()).to.equal("PKS");
        });

        it("Deve definir o gameOwner como o deployer", async function () {
            const { pokemonNFT, gameOwner } = await deployPokemonNFTFixture();
            expect(await pokemonNFT.gameOwner()).to.equal(gameOwner.address);
        });
    });

    describe("createNewPokemon", function () {
        it("Deve criar um novo pokemon e mintar o NFT para o jogador", async function () {
            const { pokemonNFT, player1 } = await deployPokemonNFTFixture();

            await pokemonNFT.createNewPokemon("Pikachu", player1.address, "pikachu.png");

            const pokemon = await pokemonNFT.pokemons(0);
            expect(pokemon.name).to.equal("Pikachu");
            expect(pokemon.img).to.equal("pikachu.png");
            expect(pokemon.level).to.equal(1);
        });

        it("Deve mintar o NFT para o endereço correto", async function () {
            const { pokemonNFT, player1 } = await deployPokemonNFTFixture();

            await pokemonNFT.createNewPokemon("Pikachu", player1.address, "pikachu.png");

            expect(await pokemonNFT.ownerOf(0)).to.equal(player1.address);
        });

        it("Deve incrementar o id corretamente ao criar múltiplos pokemons", async function () {
            const { pokemonNFT, player1, player2 } = await deployPokemonNFTFixture();

            await pokemonNFT.createNewPokemon("Pikachu", player1.address, "pikachu.png");
            await pokemonNFT.createNewPokemon("Charmander", player2.address, "charmander.png");

            expect(await pokemonNFT.ownerOf(0)).to.equal(player1.address);
            expect(await pokemonNFT.ownerOf(1)).to.equal(player2.address);
        });

        it("Deve rejeitar criação por quem não é o gameOwner", async function () {
            const { pokemonNFT, player1 } = await deployPokemonNFTFixture();

            await expect(
                pokemonNFT.connect(player1).createNewPokemon("Pikachu", player1.address, "pikachu.png")
            ).to.be.revertedWith("Somente o dono do jogo pode criar novos pókemons.");
        });
    });

    describe("battle", function () {
        it("Atacante vence: deve ganhar 2 níveis e defensor 1", async function () {
            const { pokemonNFT, player1, player2 } = await deployPokemonNFTFixture();

            // Cria dois pokemons — player1 ataca, player2 defende
            await pokemonNFT.createNewPokemon("Pikachu", player1.address, "pikachu.png");
            await pokemonNFT.createNewPokemon("Charmander", player2.address, "charmander.png");

            // Sobe o nível do atacante para garantir vitória
            await pokemonNFT.connect(player1).battle(0, 1);

            const attacker = await pokemonNFT.pokemons(0);
            const defender = await pokemonNFT.pokemons(1);

            // Ambos começam level 1, atacante >= defensor → atacante +2, defensor +1
            expect(attacker.level).to.equal(3);
            expect(defender.level).to.equal(2);
        });

        it("Defensor vence: atacante ganha 1 nível e defensor 2", async function () {
            const { pokemonNFT, player1, player2 } = await deployPokemonNFTFixture();

            await pokemonNFT.createNewPokemon("Pikachu", player1.address, "pikachu.png");
            await pokemonNFT.createNewPokemon("Charmander", player2.address, "charmander.png");

            // Sobe o nível do defensor para garantir que ele seja mais forte
            await pokemonNFT.connect(player1).battle(0, 1); // atacante vira level 3, defensor level 2
            await pokemonNFT.connect(player2).battle(1, 0); // agora defensor(0) level 3 > atacante(1) level 2

            const attacker = await pokemonNFT.pokemons(1);
            const defender = await pokemonNFT.pokemons(0);

            expect(attacker.level).to.equal(3);  // level 2 + 1
            expect(defender.level).to.equal(5);  // level 3 + 2
        });

        it("Deve rejeitar batalha de quem não é dono do pokemon atacante", async function () {
            const { pokemonNFT, ethers, player1, player2 } = await deployPokemonNFTFixture();

            await pokemonNFT.createNewPokemon("Pikachu", player1.address, "pikachu.png");
            await pokemonNFT.createNewPokemon("Charmander", player2.address, "charmander.png");

            // player2 tenta usar o pokemon 0 que pertence ao player1
            await expect(
                pokemonNFT.connect(player2).battle(0, 1)
            ).to.be.revertedWithoutReason(ethers);
        });
    });
});