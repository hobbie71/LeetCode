function findJudge(n: number, trust: number[][]): number {
    if (n === 1) return 1

    const possibleJudgeSet: Set<number> = new Set(Array.from({ length: n }, (_, index) => index + 1))
    const trustCountMap: Map<number, number> = new Map()

    for (const relation of trust) {
        const truster = relation[0]
        const trustee = relation[1]

        if (possibleJudgeSet.has(truster)) possibleJudgeSet.delete(truster)

        trustCountMap.set(trustee, (trustCountMap.get(trustee) || 0) + 1 )        
    }

    for (const num of [...possibleJudgeSet.values()]) {
        if (trustCountMap.get(num) >= n - 1) return num
    }

    return -1
};