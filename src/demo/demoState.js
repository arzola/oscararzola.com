export const REQUESTS = [
  {
    id: 'phone',
    label: 'Change our phone number',
    reply: 'Done. New number is in the header. Want to check it first?',
    change: { phone: '555-0199' },
  },
  {
    id: 'closed',
    label: "We're closed on Monday",
    reply: 'I added a notice at the top. Enjoy the day off.',
    change: { notice: 'Closed this Monday. Tacos resume Tuesday.' },
  },
  {
    id: 'sale',
    label: 'Put the tacos on sale',
    reply: 'Tacos are marked down. May the best stomach win.',
    change: { salePrice: '$3' },
  },
]

export const findRequest = (id) => REQUESTS.find((request) => request.id === id)

export const initialState = {
  live: { phone: '555-0100', notice: '', price: '$4', salePrice: '' },
  pending: null,
  // Approved changes that can still be rolled back, oldest first.
  applied: [],
  // Everything that ever happened, oldest first.
  record: [],
}

export function previewSite({ live, pending }) {
  return pending ? { ...live, ...findRequest(pending).change } : live
}

export function reducer(state, action) {
  switch (action.type) {
    case 'pick': {
      const isLive = state.applied.some(({ id }) => id === action.id)
      if (!findRequest(action.id) || isLive) return state
      return { ...state, pending: action.id }
    }
    case 'approve': {
      if (!state.pending) return state
      const id = state.pending
      return {
        live: previewSite(state),
        pending: null,
        applied: [...state.applied, { id, before: state.live }],
        record: [...state.record, { id, type: 'approved' }],
      }
    }
    case 'discard':
      return state.pending ? { ...state, pending: null } : state
    case 'object': {
      const last = state.applied.at(-1)
      if (!last) return state
      return {
        ...state,
        live: last.before,
        applied: state.applied.slice(0, -1),
        record: [...state.record, { id: last.id, type: 'reversed' }],
      }
    }
    default:
      return state
  }
}
