import EmotionSelector from './EmotionSelector'
import SliderControl from '../common/SliderControl'

export default function NavarasaAnnotator({ rasa, intensity, onRasa, onIntensity }) {
  return (
    <section>
      <p className="mb-4 text-[11px] font-extrabold tracking-[0.2em] text-zinc-500">NAVARASA</p>
      <EmotionSelector value={rasa} onChange={onRasa} />
      {rasa ? (
        <div className="mt-5">
          <SliderControl
            label="Intensity"
            minLabel="Subtle"
            maxLabel="Intense"
            min={0}
            max={1}
            value={intensity}
            onChange={onIntensity}
          />
        </div>
      ) : null}
    </section>
  )
}
