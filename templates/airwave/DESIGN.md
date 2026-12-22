# airwave — design direction

A dark broadcast studio website for an independent podcast show, online radio station or audio creator network. The sample broadcast is **Nightband** (*“Weekly conversations on craft, sound and slow machines”*), a fictional late-evening show produced from Room 3B in Halifax. Everything below is documented so an owner’s AI can rebrand the station while preserving the console system.

## Motif: broadcast studio console, VU meter & engraved sleeve plates

Audio templates often drown in loud neon gradients and stock microphone photos. `airwave` takes its cue from calm studio hardware and Lexington’s *Streamer* sensibility: deep acoustic charcoal surfaces, hairline console channels, plain scannable episode rows and fine line-drawn cover sleeves.

1. **The console bay.** Every playable deck and control bar sits on a recessed studio deck (`--color-deck: #14181F`) framed by `1px` wire rules (`--color-wire: #28303D`) over the acoustic booth ground (`--color-booth: #0B0D10`).
2. **Phosphor coral & cue LED green.** Warm phosphor coral (`--color-coral: #FF6B4A`) marks active waveform bars, timecode buttons, chapter needles and primary actions. Studio cue green (`--color-cue-on: #4ADE80`) is reserved strictly for `ON AIR / PLAYING` status LEDs and live VU meter low-to-mid segments—never for general UI chrome.
3. **Engraved sleeve plates.** Episode covers and series cards (`src/components/SleeveArt.astro`) draw six original geometric SVG technical plates—`oscilloscope`, `tonearm`, `ribbon-mic`, `patchbay`, `tape-reel` and `shortwave`—with corner calibration ticks. Zero stock photos, zero external assets.

## Signature interaction: Web-Audio studio deck, 48-bar waveform scrubber & transcript sync

Both the home hero (`/`) and every episode page (`/episodes/[slug]/`) mount `StudioDeck.astro`, a genuinely audible miniature broadcast console:

- **Built-in Web Audio API fallback.** When an episode’s `audioUrl` frontmatter is empty (`""`), clicking **Play** synthesizes a warm, detuned analog chord voiced on the episode’s `synthHz` root plus a soft low-passed analog tape floor—with a `380ms` linear attack ramp and `180ms` release ramp so playback never clicks. When a site owner sets `audioUrl` to a real `.mp3` or `.m4a` file, the deck automatically switches to native `<audio>` streaming. Audio **never** auto-plays; it starts strictly on an explicit **Play** click.
- **Interactive 48-bar SVG waveform scrubber.** Each episode deterministic-hashes its slug into 48 amplitude bars with chapter pin ticks along the top rail. Visitors can click or drag across any bar (with live `CUE mm:ss` hover readout) or scrub via keyboard (`ArrowLeft`, `ArrowRight`, `Home`, `End`), adjust playback speed (`1.0×`, `1.25×`, `1.5×`) and ride the studio gain fader (`0.0 dB` down to `-∞ dB`).
- **Chapter & verbatim transcript sync.** Clicking any **Chapter Marker** (`00:00 Cold Open`, `09:40 Building the Tape Loop`, `24:15 Field Recording`, `38:50 Listener Letters`) or any `[mm:ss]` timestamp button inside the transcript leaps the coral playhead needle directly to that percentage and highlights both the active chapter card and active transcript passage.
- **Twin-channel VU dB meter.** While playing, a stereo 12-segment `L / R` LED meter reads real-time RMS amplitude from Web Audio `AnalyserNode` channels. Under `prefers-reduced-motion: reduce`, the meter pins to a calm static `-14.0 dB` reading without flicker.

## Colour & measured WCAG contrast

Measured against `booth` (`#0B0D10`), `deck` (`#14181F`) and `channel` (`#1C222C`):

| Token | Value | Role | Contrast vs `booth` |
| --- | --- | --- | --- |
| `--color-booth` | `#0B0D10` | Acoustic booth page ground | — |
| `--color-deck` | `#14181F` | Console panels & episode rows | — |
| `--color-channel` | `#1C222C` | Fader channels, pills & active hover bays | — |
| `--color-wire` | `#28303D` | `1px` hairlines & unplayed waveform bars | decorative |
| `--color-tape` | `#F2EFE8` | Primary warm tape-cream ink | **17.05 : 1** (14.04 : 1 on `channel`) |
| `--color-cue` | `#98A1B0` | Secondary slate metadata & show notes | **7.42 : 1** (6.11 : 1 on `channel`) |
| `--color-coral` | `#FF6B4A` | Phosphor VU accent, active bars & primary buttons | **6.90 : 1** (5.68 : 1 on `channel`) |
| `--color-on-coral` | `#180804` | Dark button ink on `--color-coral` | **6.87 : 1** (against `coral`) |
| `--color-cue-on` | `#4ADE80` | `ON AIR / PLAYING` LED dots & nominal VU segments | **11.62 : 1** |

## Typography & 320px-safe scale

- **Display — Syne Variable** (`@fontsource-variable/syne`), weights `650`–`700`, controlled fluid `clamp()` steps (`--text-display-s`: `1.3rem → 1.85rem`, `--text-display-m`: `1.55rem → 2.45rem`, `--text-display-l`: `1.8rem → 3.25rem`) paired with `overflow-wrap: break-word` so wide geometric glyphs never overflow a `320px` phone screen and scale cleanly at `200%` browser zoom.
- **Body & Transcripts — Inter Variable** (`@fontsource-variable/inter`), `1rem`–`1.03125rem` at `1.65`–`1.75` line-height, `66ch` measure for effortless long-form transcript reading.
- **Console Readouts — Fira Code Variable** (`@fontsource-variable/fira-code`), `tabular-nums` for `[14:22]` timestamps, `EP. 048`, `48.0 kHz · -16 LUFS`, `1.25×` speed and VU decibel readouts.

All fonts are bundled locally via Fontsource with `Syne` and `Inter` preloaded. `scripts/make-og.mjs` uses static `@fontsource/syne` and `@fontsource/fira-code` with `opentype.js` + `sharp` to draw `public/og.png` (`1200×630`) purely as vector outline paths.

## Motion & accessibility

- Single console curve `cubic-bezier(0.22, 1, 0.36, 1)` (`160ms`–`220ms`) for tactile hover and border states.
- Pulse animations opt in via `@media (prefers-reduced-motion: no-preference)`, and the Web Audio VU meter switches to a steady level under `prefers-reduced-motion: reduce`.
- Every page carries a single `<h1>`, skip link, keyboard-operable `role="slider"` waveform scrubber, polite `aria-live` seek announcements, native `<details>` disclosures without nested headings inside `<summary>`, explicit `<label for>` form associations and verbatim HTML transcripts for all audio.
