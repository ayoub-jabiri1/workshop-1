const prompt = require("prompt-sync")();

let etage = +prompt("Donner une etage: "),
    desiredEtage = etage,
    check = false,
    minMoves = 0,
    chemin = [];

if (etage % 2 != 0) {
    etage += 1;
    check = true;
}

for (let i = 0; i <= etage; i++) {
    if (i % 2 == 0) {
        minMoves += 1;
        chemin.push(i);
    }
}

if (check) {
    chemin.push(desiredEtage);
}

console.log(`Minimum moves: ${minMoves}`);

console.log(`Le chemin exact: ${chemin.join(" -> ")}`);
