import { useState } from 'react'
import GlassCard from '../../components/common/GlassCard'
import SectionHeader from '../../components/common/SectionHeader'
import FormInput from '../../components/common/FormInput'
import FormSelect from '../../components/common/FormSelect'
import Button from '../../components/common/Button'
import PillTag from '../../components/common/PillTag'
import DataTable from '../../components/admin/DataTable'
import { CloudIcon, PlayIcon, UploadIcon } from '../../components/common/Icons'
import { LIBRARY_TRACKS } from '../../data/admin'

export default function UploadPage() {
  const [file, setFile] = useState(null)
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [genre, setGenre] = useState('Electronic')
  const [status, setStatus] = useState('Draft')
  const [tags, setTags] = useState('#HighVibe, #Mellow')
  const [library, setLibrary] = useState(LIBRARY_TRACKS)

  function onFiles(list) {
    const next = list?.[0]
    if (!next) return
    setFile(next)
    if (!title) setTitle(next.name.replace(/\.[^.]+$/, ''))
  }

  function addToLibrary() {
    if (!title) return
    setLibrary((prev) => [
      {
        id: `lib-${Date.now()}`,
        title,
        artist: artist || 'Unknown source',
        status,
        art: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=120&q=80',
      },
      ...prev,
    ])
  }

  return (
    <div>
      <SectionHeader
        title="Upload Recordings"
        subtitle="Upload and manage audio recordings for participant annotation studies."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard
          className="flex min-h-[260px] flex-col items-center justify-center border-dashed p-8 text-center"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            onFiles(e.dataTransfer.files)
          }}
        >
          <CloudIcon className="size-10 text-zinc-500" />
          <p className="mt-4 font-semibold">Drag & Drop Audio Files or</p>
          <label className="mt-4">
            <input
              type="file"
              accept="audio/mpeg,audio/wav,audio/flac,audio/ogg"
              className="hidden"
              onChange={(e) => onFiles(e.target.files)}
            />
            <span className="inline-flex h-11 cursor-pointer items-center rounded-xl bg-gradient-to-r from-coral to-immersio px-5 text-[13px] font-extrabold tracking-[0.12em]">
              Choose Files
            </span>
          </label>
          <p className="mt-4 text-[10px] tracking-[0.16em] text-zinc-500">
            SUPPORTING MP3, WAV, FLAC, OGG
          </p>
          {file ? <p className="mt-3 text-sm text-immersio">{file.name}</p> : null}
        </GlassCard>

        <GlassCard className="space-y-4 p-6">
          <FormInput
            id="title"
            label="Title"
            placeholder="e.g. Ambient Soundscape 01"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <FormInput
            id="artist"
            label="Artist / Source"
            placeholder="Ensemble or catalog source"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <FormSelect id="genre" label="Genre" value={genre} onChange={(e) => setGenre(e.target.value)}>
              <option>Electronic</option>
              <option>Classical</option>
              <option>Jazz</option>
              <option>Rock</option>
              <option>Pop</option>
              <option>Ambient</option>
            </FormSelect>
            <FormSelect id="status" label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>Draft</option>
              <option>Published</option>
            </FormSelect>
          </div>
          <FormInput
            id="tags"
            label="Research Tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </GlassCard>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <GlassCard className="flex items-center gap-4 p-4">
          <span className="flex size-10 items-center justify-center rounded-full bg-immersio text-[#062623]">
            <PlayIcon />
          </span>
          <div className="min-w-0 flex-1">
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-1/5 rounded-full bg-gradient-to-r from-coral to-zinc-500" />
            </div>
            <p className="mt-2 text-xs text-zinc-500">0:00 / 0:00</p>
          </div>
        </GlassCard>
        <div className="flex gap-2">
          <Button variant="ghostAdmin" onClick={addToLibrary}>
            <UploadIcon className="mr-2 size-4" /> UPLOAD
          </Button>
          <Button variant="teal" onClick={() => setStatus('Published')}>
            PUBLISH
          </Button>
          <Button
            variant="ghostAdmin"
            onClick={() => {
              setFile(null)
              setTitle('')
              setArtist('')
            }}
          >
            FLUSH
          </Button>
        </div>
      </div>

      <GlassCard className="mt-6 p-5">
        <p className="mb-4 text-[11px] font-bold tracking-[0.16em] text-zinc-500">
          RECORDING LIBRARY
        </p>
        <DataTable
          rows={library}
          columns={[
            {
              key: 'title',
              header: 'Track',
              render: (r) => (
                <div className="flex items-center gap-3">
                  <img src={r.art} alt="" className="size-10 rounded-md object-cover" />
                  <span className="font-semibold">{r.title}</span>
                </div>
              ),
            },
            { key: 'artist', header: 'Artist' },
            {
              key: 'status',
              header: 'Status',
              render: (r) => (
                <PillTag tone={r.status === 'Published' ? 'coral' : 'mute'}>{r.status}</PillTag>
              ),
            },
            {
              key: 'actions',
              header: 'Actions',
              render: (r) => (
                <button
                  type="button"
                  className="text-xs text-zinc-400 hover:text-coral"
                  onClick={() => setLibrary((prev) => prev.filter((row) => row.id !== r.id))}
                >
                  Delete
                </button>
              ),
            },
          ]}
        />
      </GlassCard>
    </div>
  )
}
