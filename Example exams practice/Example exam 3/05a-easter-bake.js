function easterBake(input) {
    let sugarQty = 0;
    let maxSugarUsedGr = 0;

    let flourQty = 0;
    let maxFlourUsedGr = 0;

    let breadsCount = Number(input[0]);

    let index = 1;

    for (let i = 0; i < breadsCount; i++) {
        let sugarUsedGr = Number(input[index]);
        index++;
        let flourUsedGr = Number(input[index]);
        index++;

        sugarQty += sugarUsedGr;
        if (sugarUsedGr > maxSugarUsedGr) {
            maxSugarUsedGr = sugarUsedGr;
        }

        flourQty += flourUsedGr;
        if (flourUsedGr > maxFlourUsedGr) {
            maxFlourUsedGr = flourUsedGr;
        }
    }

    let sugarPacks = Math.ceil(sugarQty / 950);
    let flourPacks = Math.ceil(flourQty / 750);

    console.log(`Sugar: ${sugarPacks}`);
    console.log(`Flour: ${flourPacks}`);
    console.log(`Max used flour is ${maxFlourUsedGr} grams, max used sugar is ${maxSugarUsedGr} grams.`);
}


easterBake(["3","400","350","250","300","450","380"]);

