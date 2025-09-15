function flowers (hrisantemiCount, rosesCount, tulipsCount, season, isHoliday) {

    let hrisantemiPrice = 0;
    let rosesPrice = 0;
    let tulipsPrice = 0;

         switch(season){
            case "Spring":
            case "Summer":
                hrisantemiPrice = 2;
                rosesPrice = 4.10;
                tulipsPrice = 2.5;
                    break;

            case "Autumn":
            case "Winter":
                    hrisantemiPrice = 3.75;
                    rosesPrice = 4.50;
                    tulipsPrice = 4.15;
                        break;
        }

        if (isHoliday === "Y") {
            hrisantemiPrice *= 1.15;
            rosesPrice *= 1.15;
            tulipsPrice *= 1.15;
        }

        let totalCost = (hrisantemiCount * hrisantemiPrice) + (rosesCount * rosesPrice) + (tulipsCount * tulipsPrice);
        let totalCount = hrisantemiCount + rosesCount + tulipsCount;

        if(tulipsCount > 7 && season === "Spring") {
            totalCost *= 0.95;
        } 
        
        if (rosesCount >= 10 && season === "Winter") {
            totalCost *= 0.90;
        }

        if(totalCount > 20) {
            totalCost *= 0.80;
        }

        totalCost += 2;

        console.log(totalCost.toFixed(2));
        
}

flowers(2, 4, 8, "Spring", "Y");
flowers(3, 10, 9, "Winter", "N");
flowers(10, 10, 10, "Autumn", "N");