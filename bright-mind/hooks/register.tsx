import type { Register, ThemeSetArgs, ThemeMessageRule } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Deep-space night: indigo surfaces, starlight text, a gold "idea" accent.
const { theme, problems } = makeColors({
  label: 'Bright Mind',
  only: 'dark',
  roles: { accent: '#8fb3ff', danger: '#ff6b8a', success: '#6fe0b0', warning: '#ffc857', pro: '#b48cff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#070a1f',
        'surface-1': '#0d1230',
        'surface-2': '#111737',
        'surface-3': '#141a3c',
        'text-primary': '#eef1ff',
        'text-secondary': '#c6cbee',
        'text-muted': '#9ea6d2',
      },
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'bright-mind', glass: { blur: 18, tint: '#070a1f', opacity: 0.55 } },
}

const bubble: ThemeMessageRule = { radius: 18, padding: 14, borderWidth: 1 }

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['sans'], lineHeight: 24, letterSpacing: 0.2 },
    Heading: { color: '#ffd27a', fontWeight: 'semibold', letterSpacing: 0.6 },
    UserMessage: {
      ...bubble,
      color: '#f4f0ff',
      backgroundColor: '#2a1f66',
      borderColor: '#b48cff66',
      fill: { gradient: { angle: 135, stops: ['#2e2170', '#1b2a6b'] } },
      shadow: { x: 0, y: 0, blur: 18, color: '#7b4dff55' },
    },
    AssistantMessage: {
      ...bubble,
      color: '#eef1ff',
      backgroundColor: '#0c1130f2',
      borderColor: '#8fb3ff33',
      shadow: { x: 0, y: 0, blur: 22, color: '#ffd16622' },
    },
    ToolUse: { color: '#c6cbee', fontFamily: ['mono'], backgroundColor: '#0a0f2af2', borderColor: '#8fb3ff2e', borderWidth: 1, radius: 10, paddingX: 10 },
  },
  sound: {
    ambience: {
      reverb: 0.6,
      layers: [
        { wave: 'brown', drone: true, gain: 0.12, filter: { type: 'lowpass', hz: 300, to: 600 } },
        { wave: 'sine', drone: true, notes: ['A2', 'E3'], gain: 0.08, tremolo: { hz: 0.08, depth: 0.5 } },
        { wave: 'bell', scatter: 0.07, notes: ['E6', 'G6', 'A6', 'C7', 'D7'], gain: 0.08, release: 3 },
      ],
    },
    cues: {
      send: { layers: [{ wave: 'sine', notes: ['A5'], glide: 7, gain: 0.25, release: 0.4 }] },
      tool: { layers: [{ wave: 'sine', notes: ['E6'], gain: 0.08, release: 0.15 }] },
      done: { reverb: 0.5, layers: [{ wave: 'bell', notes: ['C6', 'E6', 'G6', 'C7'], step: 0.11, gain: 0.25, release: 1.6 }] },
      ask: { layers: [{ wave: 'triangle', notes: ['G5', 'D6'], step: 0.14, gain: 0.2, release: 0.5 }] },
      compact: { layers: [{ wave: 'pink', gain: 0.12, attack: 0.3, release: 1, filter: { type: 'bandpass', hz: 2000, to: 400 } }] },
      error: { layers: [{ wave: 'sine', notes: ['E5'], glide: -7, gain: 0.2, release: 0.6 }] },
      click: { layers: [{ wave: 'bell', notes: ['C6', 'D6', 'E6', 'G6', 'A6', 'C7'], gain: 0.2, release: 1.2 }] },
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // An older build without `style` or `sound`: keep the colors and the sky.
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }

    $.ui.status(set.isDrawn ? undefined : '✦ Bright Mind')
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="A deep starry sky with drifting nebulae, a glowing lightbulb constellation and a ringed planet" isInteractive />
  })
}
