function fishLand (skumria, tsatsa, palamud, safrid, mussels) {
   let palamudPrice = skumria + skumria * 0.60;
   let palamudCost = palamud * palamudPrice;
   let safridPrice = tsatsa + tsatsa * 0.8;
   let safridCost = safrid * safridPrice;
   let musselsCost = mussels * 7.5;
   let totalCost = palamudCost + safridCost + musselsCost;
   console.log(totalCost.toFixed(2));
}
    

fishLand(6.9, 4.2, 1.5, 2.5, 1);