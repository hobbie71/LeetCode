function maxProfit(prices: number[]): number {
    let largestSum = 0

    let left = 0
    let right = 0

    while (right < prices.length) {
        const priceLeft = prices[left]
        const priceRight = prices[right]

        if (priceRight < priceLeft) left = right

        largestSum = Math.max(largestSum, priceRight - priceLeft)
        right++
    }

    return largestSum
};