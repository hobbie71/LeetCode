function canConstruct(ransomNote: string, magazine: string): boolean {
    const charCount: Map<string, number> = new Map()

    for (const char of magazine) {
        charCount.set(char, (charCount.get(char) || 0) + 1)
    }

    for (const char of ransomNote) {
        if (!charCount.has(char)) return false
        if (charCount.get(char) <= 0) return false

        charCount.set(char, charCount.get(char) - 1)
    }


    return true
};