import test from 'node:test'
import assert from 'node:assert/strict'
import { initialState, previewSite, reducer, REQUESTS } from './demoState.js'

const run = (...actions) => actions.reduce(reducer, initialState)
const pick = (id) => ({ type: 'pick', id })
const approve = { type: 'approve' }
const discard = { type: 'discard' }
const object = { type: 'object' }

test('a preview shows the change without touching the live site', () => {
  for (const { id } of REQUESTS) {
    const state = run(pick(id))
    assert.deepEqual(state.live, initialState.live)
    assert.notDeepEqual(previewSite(state), initialState.live)
  }
})

test('approving makes the preview live and records it', () => {
  const previewed = run(pick('phone'))
  const state = reducer(previewed, approve)
  assert.deepEqual(state.live, previewSite(previewed))
  assert.equal(state.pending, null)
  assert.equal(state.record.length, 1)
})

test('discarding drops the preview', () => {
  assert.deepEqual(run(pick('sale'), discard), initialState)
})

test('objections undo the newest change first', () => {
  const both = run(pick('phone'), approve, pick('sale'), approve)
  const once = reducer(both, object)
  assert.deepEqual(once.live, run(pick('phone'), approve).live)
  const twice = reducer(once, object)
  assert.deepEqual(twice.live, initialState.live)
  assert.equal(twice.record.length, 4)
})

test('actions with nothing to act on change nothing', () => {
  for (const action of [approve, discard, object, pick('nope'), { type: 'nope' }]) {
    assert.equal(reducer(initialState, action), initialState)
  }
})

test('a live change cannot be requested again until it is rolled back', () => {
  const live = run(pick('phone'), approve)
  assert.equal(reducer(live, pick('phone')), live)
  assert.equal(run(pick('phone'), approve, object, pick('phone')).pending, 'phone')
})

test('an objection during a preview keeps the preview', () => {
  const state = run(pick('phone'), approve, pick('sale'), object)
  assert.equal(state.pending, 'sale')
  assert.deepEqual(previewSite(state), run(pick('sale'), approve).live)
})
