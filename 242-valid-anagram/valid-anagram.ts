function isAnagram(s: string, t: string): boolean {
    const charCountMap: Map<string, number> = new Map()

    for (const char of s) {
        charCountMap.set(char, (charCountMap.get(char) || 0) + 1)
    }

    for (const char of t) {
        const count = charCountMap.get(char)
        if (!count || count <= 0) return false

        charCountMap.set(char, charCountMap.get(char) - 1)
    }

    return [...charCountMap.values()].every((num) => num === 0)
};