import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  EXAMPLE_PLAYER_HANDICAP,
  EXAMPLE_TARGET_HANDICAP,
  buildExampleAccount,
  keepStoredGuest,
} from './exampleAccount.ts'
import { buildRoundStats } from './roundStats.ts'
import { holeScore } from './shotMath.js'
import { expectedStrokes, handicapDifferential, holeStrokesGained } from './strokesGained.ts'
import { normalizeStoredDocument } from '../utils/localStorage.js'

const account = buildExampleAccount('guest-1')
const near = (actual: number, expected: number) => Math.abs(actual - expected) < 1e-6

describe('example account', () => {
  it('is a 24 handicapper measured against a target of 20', () => {
    assert.equal(account.profile.handicap, EXAMPLE_PLAYER_HANDICAP)
    assert.equal(account.profile.handicap, 24)
    assert.equal(account.profile.referenceHandicap, EXAMPLE_TARGET_HANDICAP)
    assert.equal(account.profile.referenceHandicap, 20)
    assert.equal(account.profile.onboardingComplete, true)
    assert.equal(account.exampleAccount, true)
    assert.equal(account.rounds.length, 4)
    assert.equal(account.courses.length, 3)
    assert.ok(account.clubs.length >= 8)
  })

  it('scores each round like a 24 handicap on a stored course', () => {
    for (const round of account.rounds) {
      const course = account.courses.find((item) => item.id === round.courseId)
      assert.ok(course)
      assert.equal(round.holes.length, 18)
      let score = 0
      for (const hole of round.holes) {
        const shots = account.golfShots
          .filter((shot) => shot.roundId === round.id && shot.holeNumber === hole.holeNumber)
          .sort((a, b) => a.seq - b.seq)
        const holeTotal = holeScore(shots)
        score += holeTotal
        const gained = holeStrokesGained(shots, hole.par, hole.holedOut)
        const raw = gained.reduce((sum, shot) => sum + (shot.rawSG ?? 0), 0)
        const tee = shots[0]
        assert.equal(tee.type, 'TEE')
        assert.ok(
          near(raw, expectedStrokes('TEE', tee.distance as number) - holeTotal),
          `${round.id} hole ${hole.holeNumber}`
        )
      }
      const differential = handicapDifferential(score, round.courseRating, round.slopeRating)
      assert.ok(
        Math.abs(differential - EXAMPLE_PLAYER_HANDICAP) < 0.6,
        `${round.id} differential ${differential} from score ${score}`
      )
      const stats = buildRoundStats({
        holes: round.holes,
        shots: account.golfShots.filter((shot) => shot.roundId === round.id),
        courseRating: round.courseRating,
        slopeRating: round.slopeRating,
        referenceHandicap: account.profile.referenceHandicap,
        sgMode: 'handicap',
      })
      assert.equal(stats.score, score)
      assert.ok(near(stats.differential, differential))
    }
  })

  it('keeps the sample flag after the guest document is normalised', () => {
    const stored = normalizeStoredDocument(account, 'guest-1')
    assert.equal(stored.exampleAccount, true)
    assert.equal(stored.profile.referenceHandicap, 20)
    assert.equal(stored.profile.handicap, 24)
    assert.equal(stored.rounds.length, 4)
    assert.equal(stored.courses[0].userId, 'guest-1')
  })

  it('leaves a guest their own setup and replaces a blank visit', () => {
    assert.equal(keepStoredGuest(null), false)
    assert.equal(keepStoredGuest({ rounds: [], profile: { onboardingComplete: false } }), false)
    assert.equal(keepStoredGuest(account), true)
    assert.equal(keepStoredGuest({ rounds: [{ id: 'own' }], profile: {} }), true)
    assert.equal(
      keepStoredGuest({ rounds: [], profile: { onboardingComplete: true } }),
      true
    )
  })
})
