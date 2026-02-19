/**
 * Simple fuzzy matching and text similarity utilities to make the tool "self-healing"
 */

export function findBestMatch(text: string, target: string): { found: boolean; bestMatch?: string; index?: number } {
    if (!text || !target) return { found: false };

    // 1. Try exact match first
    const exactIndex = text.indexOf(target);
    if (exactIndex !== -1) {
        return { found: true, bestMatch: target, index: exactIndex };
    }

    // 2. Try normalized match (ignore case, whitespace)
    const normalizedText = text.toLowerCase().replace(/\s+/g, ' ');
    const normalizedTarget = target.toLowerCase().replace(/\s+/g, ' ');
    const normIndex = normalizedText.indexOf(normalizedTarget);

    if (normIndex !== -1) {
        // Find the actual case/whitespace version in the original text
        // This is a bit complex, but for simple replacements we can try to find the start/end
        return { found: true, bestMatch: target }; // We'll handle this in the replace logic
    }

    // 3. Line-based fuzzy match (useful for JDs which are often multiline)
    const lines = text.split('\n');
    let bestLineIndex = -1;
    let highestScore = 0;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        const score = calculateSimilarity(line, target);
        if (score > highestScore && score > 0.7) { // 70% similarity threshold
            highestScore = score;
            bestLineIndex = i;
        }
    }

    if (bestLineIndex !== -1) {
        return { found: true, bestMatch: lines[bestLineIndex], index: bestLineIndex };
    }

    return { found: false };
}

function calculateSimilarity(s1: string, s2: string): number {
    const longer = s1.length > s2.length ? s1 : s2;
    const shorter = s1.length > s2.length ? s2 : s1;

    if (longer.length === 0) return 1.0;

    return (longer.length - editDistance(longer, shorter)) / longer.length;
}

function editDistance(s1: string, s2: string): number {
    s1 = s1.toLowerCase();
    s2 = s2.toLowerCase();

    const costs = new Array();
    for (let i = 0; i <= s1.length; i++) {
        let lastValue = i;
        for (let j = 0; j <= s2.length; j++) {
            if (i == 0)
                costs[j] = j;
            else {
                if (j > 0) {
                    let newValue = costs[j - 1];
                    if (s1.charAt(i - 1) != s2.charAt(j - 1))
                        newValue = Math.min(Math.min(newValue, lastValue),
                            costs[j]) + 1;
                    costs[j - 1] = lastValue;
                    lastValue = newValue;
                }
            }
        }
        if (i > 0)
            costs[s2.length] = lastValue;
    }
    return costs[s2.length];
}
