export class Random {
    private seed: number;

    constructor(seed: number) {
        this.seed = seed;
    }

    // Linear Congruential Generator
    // Using constants from minimal standard
    next(): number {
        this.seed = (this.seed * 16807) % 2147483647;
        return (this.seed - 1) / 2147483646;
    }

    pick<T>(arr: T[]): T {
        if (!arr || arr.length === 0) return "" as any;
        const idx = Math.floor(this.next() * arr.length);
        return arr[idx];
    }

    // Pick unique N items (simple implementation)
    pickMultiple<T>(arr: T[], n: number): T[] {
        if (!arr || arr.length === 0) return [];
        const result: T[] = [];
        const copy = [...arr];
        for (let i = 0; i < n; i++) {
            if (copy.length === 0) break;
            const idx = Math.floor(this.next() * copy.length);
            result.push(copy[idx]);
            copy.splice(idx, 1);
        }
        return result;
    }
}
