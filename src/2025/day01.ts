import { lines } from "../utils/input";

export function part2(input: string) {
    let dial = 50
    let zeros = 0
    for (const line of lines(input)) {
        let diff = line[0] === 'R' ? Number(line.slice(1)) : -Number(line.slice(1))
        while (diff < 0) {
            dial = (dial - 1 + 100) % 100
            if (dial === 0) zeros++
            diff++
        }
        while (diff > 0) {
            dial = (dial + 1) % 100
            if (dial === 0) zeros++
            diff--
        }
    }
    return zeros
}
