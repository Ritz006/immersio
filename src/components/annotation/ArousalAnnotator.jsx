import SliderControl from '../common/SliderControl'

export default function ArousalAnnotator({ value, onChange }) {
  return (
    <SliderControl
      label="Arousal"
      minLabel="Calm"
      maxLabel="Excited"
      min={-1}
      max={1}
      value={value}
      onChange={onChange}
    />
  )
}
