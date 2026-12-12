function numJewelsInStones(jewels: string, stones: string): number {
    const jewelSet: Set<string> = new Set(jewels)
    let output = 0

    for (const stone of stones) {
        if (jewelSet.has(stone)) output++
    }

    return output
};