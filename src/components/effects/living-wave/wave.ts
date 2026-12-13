export function wave(row: number, time: number, left: number, right: number) {
  const phase = row * 0.105
  const rise = Math.sin(time + phase) * 42
  const fall = Math.cos(time * 0.8 - phase) * 36
  return `M-5 ${64 + row * 5 + fall}
    C180 ${-85 + row * 11 + rise + left} 275 ${275 - row * 6 + fall + left} 590 110
    C905 ${-55 + row * 6 - rise + right} 1000 ${295 - row * 11 - fall + right} 1185 ${146 - row * 5 - rise}`
}
