<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import CopyButton from './CopyButton.vue'
import {
  generateMemorablePassword,
  generatePin,
  generateRandomPassword,
} from '../utils/random'

type Mode = 'random' | 'memorable' | 'pin'

const mode = ref<Mode>('random')
const randomLength = ref(16)
const includeNumbers = ref(true)
const includeSymbols = ref(true)
const memorableLength = ref(12)
const capitalizeFirst = ref(true)
const useFullWords = ref(true)
const pinLength = ref(6)
const generatedValue = ref('')

const outputLabel = computed(() => {
  if (mode.value === 'pin') {
    return 'Generated PIN'
  }

  if (mode.value === 'memorable') {
    return 'Generated memorable password'
  }

  return 'Generated password'
})

const copyLabel = computed(() => (mode.value === 'pin' ? 'Copy PIN' : 'Copy password'))

function regenerate() {
  if (mode.value === 'random') {
    generatedValue.value = generateRandomPassword({
      length: randomLength.value,
      includeNumbers: includeNumbers.value,
      includeSymbols: includeSymbols.value,
    })
    return
  }

  if (mode.value === 'memorable') {
    generatedValue.value = generateMemorablePassword({
      length: memorableLength.value,
      capitalizeFirst: capitalizeFirst.value,
      useFullWords: useFullWords.value,
    })
    return
  }

  generatedValue.value = generatePin(pinLength.value)
}

watch(
  [mode, randomLength, includeNumbers, includeSymbols, memorableLength, capitalizeFirst, useFullWords, pinLength],
  regenerate,
  { immediate: true },
)
</script>

<template>
  <section class="tool-panel" aria-labelledby="password-generator-heading">
    <div class="panel-heading">
      <div>
        <p class="eyebrow">local generator</p>
        <h2 id="password-generator-heading">Random Password Generator</h2>
      </div>
      <div class="segmented" aria-label="Password generator mode">
        <button
          v-for="item in ['random', 'memorable', 'pin']"
          :key="item"
          type="button"
          :class="['segment', { active: mode === item }]"
          @click="mode = item as Mode"
        >
          {{ item === 'pin' ? 'PIN' : item[0].toUpperCase() + item.slice(1) }}
        </button>
      </div>
    </div>

    <div class="output-block" aria-live="polite">
      <span class="output-label">{{ outputLabel }}</span>
      <span class="output-value">{{ generatedValue }}</span>
    </div>

    <div v-if="mode === 'random'" class="controls-grid">
      <label class="field">
        <span>Total characters</span>
        <input v-model.number="randomLength" type="range" min="4" max="100" />
        <strong>{{ randomLength }}</strong>
      </label>

      <label class="toggle-row">
        <input v-model="includeNumbers" type="checkbox" />
        <span>Include numbers</span>
      </label>

      <label class="toggle-row">
        <input v-model="includeSymbols" type="checkbox" />
        <span>Include symbols</span>
      </label>
    </div>

    <div v-else-if="mode === 'memorable'" class="controls-grid">
      <label class="field">
        <span>Total characters</span>
        <input v-model.number="memorableLength" type="range" min="4" max="15" />
        <strong>{{ memorableLength }}</strong>
      </label>

      <label class="toggle-row">
        <input v-model="capitalizeFirst" type="checkbox" />
        <span>Capitalize first letter</span>
      </label>

      <label class="toggle-row">
        <input v-model="useFullWords" type="checkbox" />
        <span>Use full words</span>
      </label>
    </div>

    <div v-else class="controls-grid compact">
      <label class="field">
        <span>Total digits</span>
        <input v-model.number="pinLength" type="range" min="4" max="12" />
        <strong>{{ pinLength }}</strong>
      </label>
    </div>

    <div class="actions">
      <CopyButton :value="generatedValue" :label="copyLabel" :aria-label="copyLabel" />
      <button class="button primary" type="button" @click="regenerate">
        Refresh
      </button>
    </div>
  </section>
</template>

<style scoped>
.panel-heading {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: flex-start;
}

.segmented {
  display: inline-flex;
  padding: 0.2rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-strong);
}

.segment {
  border: 0;
  border-radius: 999px;
  color: var(--muted);
  background: transparent;
  padding: 0.5rem 0.85rem;
  cursor: pointer;
}

.segment.active {
  color: var(--text);
  background: var(--accent-soft);
  box-shadow: inset 0 0 0 1px var(--accent-muted);
}

.controls-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: minmax(16rem, 1fr) repeat(2, max-content);
  align-items: end;
}

.controls-grid.compact {
  grid-template-columns: minmax(16rem, 1fr);
}

.field {
  display: grid;
  gap: 0.5rem;
  color: var(--muted);
  font-size: 0.92rem;
}

.field strong {
  color: var(--text);
  font-family: var(--mono);
}

.toggle-row {
  min-height: 2.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  color: var(--text);
  white-space: nowrap;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

@media (max-width: 820px) {
  .panel-heading,
  .controls-grid {
    grid-template-columns: 1fr;
    flex-direction: column;
  }

  .segmented {
    width: 100%;
  }

  .segment {
    flex: 1;
  }
}
</style>
