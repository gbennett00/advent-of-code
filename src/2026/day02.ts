// roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
const map = { 
    'r': 6, 
    'o': 1,
    'y': 2, 
    'g': 3,
    'b': 4, 
    'v': 5
}
type Color = keyof typeof map;

export function part1(input: string) {
    const program: Color[] = toTypedValues(input)
    return calcDistance(program)
}

export function part2(input: string) {
    const unsorted = toTypedValues(input)
    return calcDistance(unsorted.sort((a, b) => map[b] - map[a]))
}

function calcDistance(program: Color[]) {
    let dist = 0, curr: Color = 'r'
    for (const next of [...program]) {
        let step = map[next] - map[curr]
        if (step <= 0) step += 6
        dist += step, curr = next
    }
    return dist
}

function toTypedValues(input: string): Color[] {
    const arr: Color[] = []
    for (const value of [...input.trim()]) {
        if (!Object.hasOwn(map, value)) {
            throw Error('invalid input');
        }
        arr.push(value as Color)
    }
    return arr;
}

export const examples = [
    { input: "obbvb", part1: 16 },
    { input: "roygbv", part1: 11 },
    { input: "vbgyor", part1: 30 },
    { input: "vvvvvv", part1: 35 },
    { input: "rybryb", part2: 32 },
    { input: "vrvbvg", part2: 33 },
    { input: "groovyyoyo", part2: 55 },
    { input: "roygbvroygbvroygbv", part2: 103 },
]
