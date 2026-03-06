import hre from "hardhat";

async function main() {
    console.log("Iniciando deploy do PokemonNFT...\n");

    const connection = await hre.network.connect();
    const ethers = connection.ethers;

    // Pega os signers (contas disponíveis)
    const [deployer, player1, player2] = await ethers.getSigners();

    console.log("Deploy sendo feito com a conta:", deployer.address);
    console.log("Saldo da conta:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "ETH\n");

    // Deploy do contrato
    const pokemonNFT = await ethers.deployContract("PokemonNFT");
    await pokemonNFT.waitForDeployment();

    const contractAddress = await pokemonNFT.getAddress();
    console.log("PokemonNFT deployado em:", contractAddress);
    console.log("Game Owner:", await pokemonNFT.gameOwner());
    console.log("Nome:", await pokemonNFT.name());
    console.log("Simbolo:", await pokemonNFT.symbol());
    console.log();

    // Criar alguns Pokémons de exemplo para teste
    console.log("Criando Pokemons de exemplo...\n");

    const tx1 = await pokemonNFT.createNewPokemon(
        "Pikachu",
        player1.address,
        "https://bafybeihyn5kkarfgxum5y3623p6o4bga5coebqb2jjvx4o2kkvzueemcgu.ipfs.dweb.link?filename=pikachu.png"
    );
    await tx1.wait();
    console.log("Pikachu criado para:", player1.address);

    const tx2 = await pokemonNFT.createNewPokemon(
        "Charmander",
        player2.address,
        "https://bafybeia2ce7bqmau6cbpvyr4bojabimchrqaxgv6cr5juyuntcjlinxxoq.ipfs.dweb.link?filename=charmander.png"
    );
    await tx2.wait();
    console.log("Charmander criado para:", player2.address);

    const tx3 = await pokemonNFT.createNewPokemon(
        "Bulbasaur",
        player1.address,
        "https://bafybeih6u3c33pigewf44bqzws3mtv7yfdwyphqqceymyu3vy44sns5jaa.ipfs.dweb.link?filename=bulbasaur.png"
    );
    await tx3.wait();
    console.log("Bulbasaur criado para:", player1.address);

    const tx4 = await pokemonNFT.createNewPokemon(
        "Squirtle",
        player2.address,
        "https://bafybeihcxo2kojgx2kheoy4sfd25hpkwqoscho774tu5vcevdxvznhgo6y.ipfs.dweb.link?filename=squirtle.png"
    );
    await tx4.wait();
    console.log("Squirtle criado para:", player2.address);

    console.log("\nDeploy completo!\n");
    console.log("Resumo:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("Contrato:", contractAddress);
    console.log("Game Owner:", deployer.address);
    console.log("Player 1:", player1.address);
    console.log("Player 2:", player2.address);
    console.log("Total de Pokémons:", 4);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    // Verificar os Pokémons criados
    console.log("Verificando Pokemons criados:");
    for (let i = 0; i < 4; i++) {
        const pokemon = await pokemonNFT.pokemons(i);
        const owner = await pokemonNFT.ownerOf(i);
        console.log(`  #${i} - ${pokemon.name} (Level ${pokemon.level}) - Owner: ${owner}`);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
