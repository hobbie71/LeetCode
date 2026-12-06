function subdomainVisits(cpdomains: string[]): string[] {
    const counts: Map<string, number> = new Map()

    for (const cpdomain of cpdomains) {
        const [countStr, domain] = cpdomain.split(" ")
        const parts: string[] = domain.split(".")

        for (let i = 0; i < parts.length; i++) {
            const subdomain = parts.slice(i, parts.length).join(".")

            counts.set(
                subdomain, 
                (counts.get(subdomain) ?? 0) + Number(countStr)
            )
        }
    }

    return [...counts].map(([subdomain, count]) => `${count} ${subdomain}`)
};