const charMap: Map<string, string> = new Map([
    ['(', ')'],
    ['[', ']'],
    ['{', '}']
])

function isValid(s: string): boolean {
    const stack: string[] = []

    for (const char of s) {
        if (charMap.has(char)) {
            stack.push(charMap.get(char))
        } else {
            if (!stack.length || char !== stack.pop()) return false
        }
    }

    return stack.length === 0
};