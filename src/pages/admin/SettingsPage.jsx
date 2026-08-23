import GlassCard from '../../components/common/GlassCard'
import SectionHeader from '../../components/common/SectionHeader'
import FormInput from '../../components/common/FormInput'
import FormSelect from '../../components/common/FormSelect'
import Button from '../../components/common/Button'

export default function SettingsPage() {
  return (
    <div>
      <SectionHeader
        title="Settings"
        subtitle="Lab defaults for stimulus presentation and annotation quality control."
      />
      <GlassCard className="max-w-xl space-y-4 p-6">
        <FormInput id="lab" label="Lab name" defaultValue="IMMERSIO Music Research Lab" />
        <FormSelect id="protocol" label="Default annotation protocol" defaultValue="navarasa-va">
          <option value="navarasa-va">Navarasa + Valence-Arousal</option>
          <option value="va">Valence-Arousal only</option>
        </FormSelect>
        <FormSelect id="window" label="Default listen window" defaultValue="120">
          <option value="30">30 seconds</option>
          <option value="60">1 minute</option>
          <option value="120">2 minutes</option>
          <option value="full">Entire track</option>
        </FormSelect>
        <Button variant="teal">Save settings</Button>
      </GlassCard>
    </div>
  )
}
