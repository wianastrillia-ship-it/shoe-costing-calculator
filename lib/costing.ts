export type CostingInput = {
  unit: 'kodi' | 'pasang';
  quantity: number;
  productionPrice: number;
  boxCost: number;
  plasticCost: number;
  sellingPrice: number;
  platformFeePercent: number;
  sellerShippingPerPair: number;
};

export function calculateCosting(input: CostingInput) {
  const pairs = input.unit === 'kodi' ? input.quantity * 20 : input.quantity;
  const productionTotal = input.productionPrice * input.quantity;
  const packagingTotal = input.boxCost + input.plasticCost;
  const totalCost = productionTotal + packagingTotal;
  const costPerPair = pairs === 0 ? 0 : totalCost / pairs;
  const canCalculatePercentages = pairs !== 0 && input.sellingPrice !== 0;

  const calculateProfit = (profitPerPair: number) => ({
    profitPerPair,
    profitTotal: profitPerPair * pairs,
    marginOnCostPercent:
      !canCalculatePercentages || costPerPair === 0
        ? 0
        : (profitPerPair / costPerPair) * 100,
    marginOnPricePercent: canCalculatePercentages
      ? (profitPerPair / input.sellingPrice) * 100
      : 0,
  });

  return {
    pairs,
    productionTotal,
    packagingTotal,
    totalCost,
    costPerPair,
    direct: calculateProfit(input.sellingPrice - costPerPair),
    marketplace: calculateProfit(
      input.sellingPrice -
        costPerPair -
        (input.sellingPrice * input.platformFeePercent) / 100 -
        input.sellerShippingPerPair,
    ),
  };
}

export function priceFromMarkup(costPerPair: number, markupPercent: number) {
  return costPerPair * (1 + markupPercent / 100);
}