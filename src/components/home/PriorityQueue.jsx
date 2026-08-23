import { Link } from 'react-router-dom'
import { QUEUE_TRACKS } from '../../data/home'
import { PATHS } from '../../router/paths'
import QueueTrackCard from './QueueTrackCard'

export default function PriorityQueue() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <h2 className="text-xl font-bold tracking-tight">Priority Queue</h2>
        <Link
          to={PATHS.player}
          className="text-[11px] font-bold tracking-[0.18em] text-immersio"
        >
          VIEW ALL
        </Link>
      </div>
      <ul className="flex flex-col gap-3">
        {QUEUE_TRACKS.map((track) => (
          <li key={track.id}>
            <QueueTrackCard track={track} />
          </li>
        ))}
      </ul>
    </section>
  )
}
