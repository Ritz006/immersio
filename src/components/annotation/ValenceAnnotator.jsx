import SliderControl from '../common/SliderControl'

export default function ValenceAnnotator({ value, onChange }) {
  return (
    <SliderControl
      label="Valence"
      minLabel="Negative"
      maxLabel="Positive"
      min={-1}
      max={1}
      value={value}
      onChange={onChange}
    />
  )
}
