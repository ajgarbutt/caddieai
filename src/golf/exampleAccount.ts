/**
 * Sample account shown when someone looks at the app without signing up.
 * Courses and carry distances are copied from data already stored for players.
 * Rounds are new: each one scores like a 24 handicap, and strokes gained is
 * compared with a target handicap of 20.
 */
import { seedHoleSteps } from './seedRounds.ts'
import type { SeedShot } from './seedRounds.ts'

export const EXAMPLE_PLAYER_HANDICAP = 24
export const EXAMPLE_TARGET_HANDICAP = 20
export const EXAMPLE_NAME = 'Sam'

type ExampleHole = {
  holeNumber: number
  par: 3 | 4 | 5
  yards: number
}

type ExampleCourse = {
  id: string
  name: string
  teeName: string
  courseRating: number
  slopeRating: number
  holes: ExampleHole[]
}

const GIRTON: ExampleCourse = {
  id: 'example-girton-white',
  name: 'Girton',
  teeName: 'White',
  courseRating: 69.4,
  slopeRating: 120,
  holes: [
    { holeNumber: 1, par: 4, yards: 288 },
    { holeNumber: 2, par: 5, yards: 490 },
    { holeNumber: 3, par: 4, yards: 426 },
    { holeNumber: 4, par: 3, yards: 133 },
    { holeNumber: 5, par: 4, yards: 393 },
    { holeNumber: 6, par: 3, yards: 184 },
    { holeNumber: 7, par: 4, yards: 418 },
    { holeNumber: 8, par: 3, yards: 165 },
    { holeNumber: 9, par: 4, yards: 327 },
    { holeNumber: 10, par: 4, yards: 400 },
    { holeNumber: 11, par: 4, yards: 405 },
    { holeNumber: 12, par: 3, yards: 185 },
    { holeNumber: 13, par: 4, yards: 296 },
    { holeNumber: 14, par: 4, yards: 455 },
    { holeNumber: 15, par: 4, yards: 378 },
    { holeNumber: 16, par: 4, yards: 395 },
    { holeNumber: 17, par: 3, yards: 138 },
    { holeNumber: 18, par: 5, yards: 568 },
  ],
}

const SALTFORD: ExampleCourse = {
  id: 'example-saltford-yellow',
  name: 'Saltford',
  teeName: 'Yellow',
  courseRating: 70.2,
  slopeRating: 119,
  holes: [
    { holeNumber: 1, par: 5, yards: 521 },
    { holeNumber: 2, par: 3, yards: 141 },
    { holeNumber: 3, par: 4, yards: 334 },
    { holeNumber: 4, par: 4, yards: 412 },
    { holeNumber: 5, par: 5, yards: 527 },
    { holeNumber: 6, par: 4, yards: 430 },
    { holeNumber: 7, par: 4, yards: 346 },
    { holeNumber: 8, par: 4, yards: 453 },
    { holeNumber: 9, par: 3, yards: 168 },
    { holeNumber: 10, par: 4, yards: 354 },
    { holeNumber: 11, par: 3, yards: 157 },
    { holeNumber: 12, par: 4, yards: 335 },
    { holeNumber: 13, par: 4, yards: 403 },
    { holeNumber: 14, par: 5, yards: 476 },
    { holeNumber: 15, par: 4, yards: 298 },
    { holeNumber: 16, par: 4, yards: 363 },
    { holeNumber: 17, par: 3, yards: 120 },
    { holeNumber: 18, par: 4, yards: 353 },
  ],
}

const ROYSTON: ExampleCourse = {
  id: 'example-royston-yellow',
  name: 'Royston Golf Club',
  teeName: 'Yellow',
  courseRating: 68.5,
  slopeRating: 122,
  holes: [
    { holeNumber: 1, par: 5, yards: 466 },
    { holeNumber: 2, par: 4, yards: 304 },
    { holeNumber: 3, par: 4, yards: 351 },
    { holeNumber: 4, par: 4, yards: 397 },
    { holeNumber: 5, par: 3, yards: 168 },
    { holeNumber: 6, par: 3, yards: 147 },
    { holeNumber: 7, par: 4, yards: 295 },
    { holeNumber: 8, par: 4, yards: 356 },
    { holeNumber: 9, par: 5, yards: 493 },
    { holeNumber: 10, par: 3, yards: 222 },
    { holeNumber: 11, par: 4, yards: 335 },
    { holeNumber: 12, par: 3, yards: 217 },
    { holeNumber: 13, par: 4, yards: 323 },
    { holeNumber: 14, par: 4, yards: 338 },
    { holeNumber: 15, par: 4, yards: 335 },
    { holeNumber: 16, par: 3, yards: 131 },
    { holeNumber: 17, par: 5, yards: 525 },
    { holeNumber: 18, par: 4, yards: 324 },
  ],
}

export const EXAMPLE_COURSES = [GIRTON, SALTFORD, ROYSTON]

/**
 * Each plan is 18 hole results. The mix of pars, bogeys, doubles, and one
 * penalty hole is chosen so the round's handicap differential is about 24.
 */
const ROUND_PLANS = [
  {
    id: 'example-round-1',
    course: GIRTON,
    playedAt: '2026-08-09',
    plan: 'B D B P D B W D B T B 3 D OB B B P R',
  },
  {
    id: 'example-round-2',
    course: SALTFORD,
    playedAt: '2026-08-30',
    plan: 'R B B D D W B T P B 3 D B P OB D P B',
  },
  {
    id: 'example-round-3',
    course: ROYSTON,
    playedAt: '2026-09-20',
    plan: 'D B B D P B W B R 3 T P D B OB B B P',
  },
  {
    id: 'example-round-4',
    course: GIRTON,
    playedAt: '2026-10-11',
    plan: 'D R B 3 W B B P D OB B D T B B B P D',
  },
]

const CLUBS = [
  { id: 'example-club-driver', name: 'Driver', distance: 250 },
  { id: 'example-club-3h', name: '3 Hybrid', distance: 220 },
  { id: 'example-club-5i', name: '5 Iron', distance: 185 },
  { id: 'example-club-6i', name: '6 Iron', distance: 175 },
  { id: 'example-club-7i', name: '7 Iron', distance: 165 },
  { id: 'example-club-8i', name: '8 Iron', distance: 155 },
  { id: 'example-club-9i', name: '9 Iron', distance: 145 },
  { id: 'example-club-pw', name: 'Pitching Wedge', distance: 135 },
  { id: 'example-club-gw', name: 'Gap Wedge', distance: 115 },
  { id: 'example-club-sw', name: 'Sand Wedge', distance: 100 },
]

function shotsFor(roundId: string, holes: ExampleHole[], plan: string): SeedShot[] {
  const codes = plan.split(' ')
  if (codes.length !== holes.length) {
    throw new Error(`${roundId} has ${codes.length} holes.`)
  }
  const shots: SeedShot[] = []
  holes.forEach((hole, holeIndex) => {
    const steps = seedHoleSteps(hole.par, hole.yards, codes[holeIndex])
    steps.forEach((step, index) => {
      const penalty = step.type === 'PENALTY'
      shots.push({
        id: `${roundId}-h${hole.holeNumber}-s${index + 1}`,
        roundId,
        holeNumber: hole.holeNumber,
        seq: index + 1,
        type: step.type,
        distance: penalty ? null : (step.distance ?? null),
        penaltyStrokes: penalty ? (step.penaltyStrokes ?? 0) : 0,
        penaltyKind: penalty ? (step.penaltyKind ?? null) : null,
      })
    })
  })
  return shots
}

const STAMP = '2026-01-15T12:00:00.000Z'

/**
 * A finished sample document for one guest id. Ids are local to this device
 * so they do not collide with courses already stored for signed-in players.
 */
export function buildExampleAccount(userId: string) {
  const courses = EXAMPLE_COURSES.map((course) => ({
    id: course.id,
    userId,
    name: course.name,
    teeName: course.teeName,
    courseRating: course.courseRating,
    slopeRating: course.slopeRating,
    deletedAt: null,
    createdAt: STAMP,
    updatedAt: STAMP,
  }))
  const courseHoles = EXAMPLE_COURSES.flatMap((course) =>
    course.holes.map((hole) => ({
      id: `${course.id}-h${hole.holeNumber}`,
      courseId: course.id,
      holeNumber: hole.holeNumber,
      par: hole.par,
      yards: hole.yards,
    }))
  )
  const rounds = ROUND_PLANS.map((round) => ({
    id: round.id,
    userId,
    courseId: round.course.id,
    playedAt: round.playedAt,
    createdAt: `${round.playedAt}T12:00:00.000Z`,
    updatedAt: `${round.playedAt}T12:00:00.000Z`,
    nineHoles: false,
    status: 'complete' as const,
    includeInAnalysis: true,
    notes: null,
    handicapScoreOverride: null,
    courseRating: round.course.courseRating,
    slopeRating: round.course.slopeRating,
    holes: round.course.holes.map((hole) => ({ ...hole, holedOut: true })),
  }))
  const golfShots = ROUND_PLANS.flatMap((round) =>
    shotsFor(round.id, round.course.holes, round.plan)
  )

  return {
    exampleAccount: true,
    schemaVersion: 1,
    userId,
    clubs: CLUBS.map((club) => ({ ...club, unit: 'yards' })),
    profile: {
      name: EXAMPLE_NAME,
      handicap: EXAMPLE_PLAYER_HANDICAP,
      units: 'yards',
      sassMode: false,
      onboardingComplete: true,
      referenceHandicap: EXAMPLE_TARGET_HANDICAP,
      sgMode: 'handicap' as const,
    },
    currentShot: null,
    sgChat: { messages: [], scope: null },
    feedback: [],
    voiceSettings: { autoReadResponses: true },
    courses,
    courseHoles,
    rounds,
    golfShots,
  }
}

/**
 * Keep a guest document that is already the sample, or one the guest filled
 * in themselves. A blank visit gets a fresh sample instead.
 */
export function keepStoredGuest(parsed: unknown): boolean {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false
  const doc = parsed as {
    exampleAccount?: unknown
    rounds?: unknown
    profile?: { onboardingComplete?: unknown }
  }
  if (doc.exampleAccount === true) return true
  if (Array.isArray(doc.rounds) && doc.rounds.length > 0) return true
  return doc.profile?.onboardingComplete === true
}
