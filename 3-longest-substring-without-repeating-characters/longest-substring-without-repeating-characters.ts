function lengthOfLongestSubstring(s: string): number {
    let output: number = 0
    const indexMap: Map<string, number> = new Map()

    let left = 0
    let right = 0

    while (right < s.length) {
        const char = s[right]
        const prev = indexMap.get(char)

        if (prev !== undefined && prev >= left) {
            left = prev + 1
        }
        
        indexMap.set(char, right)
        output = Math.max(output, right - left + 1)

        right++
    }

    return output
};