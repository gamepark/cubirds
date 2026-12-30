import { cardWidth } from '../material/cardSize'

/** A card in the air. The angles are in degrees: tilt on the table, and turn around its height */
export type Pose = { x: number; y: number; z: number; width: number; tilt: number; turn: number }

/** Where the transforms of a locator put a card */
export const readPose = (transforms: string[]): Pose => {
  const pose = { x: 0, y: 0, z: 0, width: cardWidth, tilt: 0, turn: 0 }
  for (const transform of transforms) {
    const [x, y, z] = /^translate3d\((.*)em, ?(.*)em, ?(.*)em\)$/.exec(transform)?.slice(1).map(Number) ?? [0, 0, 0]
    pose.x += x
    pose.y += y
    pose.z += z
    pose.width *= Number(/^scale\((.*)\)$/.exec(transform)?.[1] ?? 1)
    pose.tilt += Number(/^rotateZ\((.*)deg\)$/.exec(transform)?.[1] ?? 0)
  }
  return pose
}

/** The cards turn flat, narrower and skewed: turned for real, their edges would go through their neighbours */
export const writePose = ({ x, y, z, width, tilt, turn }: Pose) => {
  const angle = (turn * Math.PI) / 180
  const scale = width / cardWidth
  return [
    `translate3d(${x.toFixed(2)}em, ${y.toFixed(2)}em, ${z.toFixed(2)}em)`,
    `rotateZ(${tilt.toFixed(1)}deg)`,
    `skewY(${(Math.sin(angle) * 9).toFixed(1)}deg)`,
    `rotateY(${Math.cos(angle) < 0 ? 180 : 0}deg)`,
    `scale(${(scale * Math.max(0.02, Math.abs(Math.cos(angle)))).toFixed(3)}, ${scale.toFixed(3)})`
  ]
}
