function topKFrequent(nums: number[], k: number): number[] {
    const numCountMap: Map<number, number> = new Map()

    for (const num of nums) {
        numCountMap.set(num, (numCountMap.get(num) || 0) + 1)
    }

    return [...numCountMap.entries()].sort((a, b) => b[1] - a[1]).map((entry) => entry[0]).slice(0, k)
};