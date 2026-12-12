function groupAnagrams(strs: string[]): string[][] {
    const anagramsMap: Map<string, string[]> = new Map()

    for (const str of strs) {
        const sortedStr: string = str.split("").sort((a, b) => a.localeCompare(b)).join("")

        if (anagramsMap.has(sortedStr)) {
            anagramsMap.get(sortedStr).push(str)
        } else {
            anagramsMap.set(sortedStr, [str])
        }
    }

    return [...anagramsMap.values()]
};