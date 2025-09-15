function tenninsEquipment (racketPrice, racketCount, shoesCount) {
    let shoesPrice = racketPrice / 6;
    let racketsEndPrice = racketCount * racketPrice;
    let shoesEndPrice = shoesCount * shoesPrice;
    let otherEquipment = (racketsEndPrice + shoesEndPrice) * 0.2;

    let totalCost = racketsEndPrice + shoesEndPrice + otherEquipment;
   
    console.log(`Price to be paid by Djokovic ${Math.floor(totalCost /8)}`);
    console.log(`Price to be paid by sponsors ${Math.ceil(totalCost * 7/8)}`);    
}

tenninsEquipment(850, 4, 2);
tenninsEquipment(386, 7, 4);
