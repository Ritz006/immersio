import GlassCard from '../../components/common/GlassCard'
import SectionHeader from '../../components/common/SectionHeader'
import PillTag from '../../components/common/PillTag'
import Button from '../../components/common/Button'
import DataTable from '../../components/admin/DataTable'
import ConsensusMap from '../../components/admin/ConsensusMap'
import BarChart from '../../components/admin/BarChart'
import ProgressCircle from '../../components/admin/ProgressCircle'
import {
  ADMIN_ANNOTATIONS,
  CONSENSUS_POINTS,
  EMOTION_DIST,
} from '../../data/admin'

const avg = {
  x: CONSENSUS_POINTS.reduce((s, p) => s + p.x, 0) / CONSENSUS_POINTS.length,
  y: CONSENSUS_POINTS.reduce((s, p) => s + p.y, 0) / CONSENSUS_POINTS.length,
}

export default function AnnotationsPage() {
  return (
    <div>
      <SectionHeader
        title="Song Annotations"
        subtitle="How differently are annotators interpreting the same song?"
      />

      <GlassCard className="mb-6 flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="text-xl font-extrabold">Neon Dystopia</p>
          <p className="text-sm text-zinc-400">Synthetix Collective</p>
        </div>
        <PillTag tone="coral">ANNOTATION MODE</PillTag>
        <div className="flex flex-wrap gap-6 text-sm text-zinc-400">
          <span>5 Annotators</span>
          <span>12 Total Tags</span>
          <span>87% Avg Listening</span>
          <span className="text-immersio">Consensus: Energetic</span>
        </div>
      </GlassCard>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
        <GlassCard className="p-5">
          <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
            VALENCE-AROUSAL CONSENSUS MAP
          </p>
          <ConsensusMap points={CONSENSUS_POINTS} average={avg} />
        </GlassCard>

        <div className="space-y-4">
          <GlassCard className="p-5">
            <p className="text-[11px] font-bold tracking-[0.16em] text-zinc-500">AI INSIGHT</p>
            <p className="mt-3 text-sm leading-6 text-zinc-300">
              Most annotators perceived this track as high-energy with moderately positive
              valence. One outlier sits in the calm-negative quadrant and should be reviewed
              before gold-label assignment.
            </p>
          </GlassCard>
          <GlassCard className="p-5">
            <p className="text-[11px] font-bold tracking-[0.16em] text-zinc-500">
              CONSENSUS METRICS
            </p>
            <p className="mt-3 text-sm">Emotion Agreement 3/5 Match</p>
            <p className="mt-1 text-sm text-zinc-400">
              Valence {avg.x.toFixed(2)} · Arousal {avg.y.toFixed(2)}
            </p>
            <div className="mt-4">
              <ProgressCircle value={82} label="OVERALL SCORE" />
            </div>
          </GlassCard>
          <GlassCard className="p-5">
            <p className="text-[11px] font-bold tracking-[0.16em] text-coral">
              ADMIN DECISION · NEEDS REVIEW
            </p>
            <div className="mt-4 grid gap-2">
              <Button variant="ghostAdmin">SET FINAL EMOTION</Button>
              <Button variant="ghostAdmin">LISTEN TO TRACK</Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="teal">VALIDATE</Button>
                <Button variant="danger">REJECT</Button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <GlassCard className="p-5">
          <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
            EMOTION DISTRIBUTION
          </p>
          <BarChart items={EMOTION_DIST} />
        </GlassCard>
        <GlassCard className="p-5">
          <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
            INDIVIDUAL BREAKDOWN
          </p>
          <DataTable
            rows={ADMIN_ANNOTATIONS}
            columns={[
              { key: 'annotator', header: 'Annotator' },
              { key: 'emotion', header: 'Emotion' },
              { key: 'rasa', header: 'Navarasa' },
              { key: 'valence', header: 'Valence' },
              { key: 'arousal', header: 'Arousal' },
              {
                key: 'confidence',
                header: 'Confidence',
                render: (r) => `${r.confidence}%`,
              },
              { key: 'timestamp', header: 'Timestamp' },
            ]}
          />
        </GlassCard>
      </div>
    </div>
  )
}
