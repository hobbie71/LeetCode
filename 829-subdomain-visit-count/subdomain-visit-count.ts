function subdomainVisits(cpdomains: string[]): string[] {
    const map: Map<string, number> = new Map()

    for (let cpdomain of cpdomains) {
        const [numVisits, fullDomain] = cpdomain.split(" ")
        const domains: string[] = fullDomain.split(".")

        for (let i = 0; i < domains.length; i++) {
            const domain = domains[i]
            const completedDomain: string = domains.slice(i, domains.length).join(".")

            if (map.has(completedDomain)) {
                map.set(completedDomain, map.get(completedDomain) + Number(numVisits))
            } else {
                map.set(completedDomain, Number(numVisits))
            }
        }
    }

    // Generate output

    const output: string[] = []

    for (let [key, value] of map) {
        output.push(`${value} ${key}`)
    }

    return output
};