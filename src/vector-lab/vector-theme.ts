export const classroomCanvasColor = '#0b2d25'

const classroomColors: Readonly<Record<string, string>> = {
  '#12675b': '#58e1ce',
  '#3159a4': '#8cb8ff',
  '#9d3e21': '#ffb077',
  '#775391': '#d5adff',
  '#52615a': '#d3e6df',
}

export function classroomColor(color: string) {
  return classroomColors[color.toLowerCase()] ?? color
}
