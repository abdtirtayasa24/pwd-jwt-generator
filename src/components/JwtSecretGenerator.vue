<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import CopyButton from './CopyButton.vue'
import { generateJwtSecret, maskSecret, type JwtSecret } from '../utils/jwtSecret'

const quickOptions = [
  { bits: 256, info: 'Standard for HS256' },
  { bits: 512, info: 'High security' },
  { bits: 128, info: 'Testing only' },
]

const bitOptions = Array.from({ length: (512 - 32) / 8 + 1 }, (_, index) => 32 + index * 8)
const selectedBits = ref(256)
const showFullSecret = ref(false)
const secret = ref<JwtSecret>(generateJwtSecret(256))

const displayedSecret = computed(() =>
  showFullSecret.value ? secret.value.value : maskSecret(secret.value.value),
)

function regenerate() {
  secret.value = generateJwtSecret(selectedBits.value)
}

watch(selectedBits, regenerate, { immediate: true })
</script>

<template>
  <section class="tool-panel" aria-labelledby="jwt-heading">
    <div class="panel-heading simple">
      <p class="eyebrow">HMAC signing material</p>
      <h2 id="jwt-heading">JWT Secrets Generator</h2>
      <p class="panel-copy">Generate Base64URL secrets for JWT signing. Values stay in this browser.</p>
    </div>

    <div class="quick-grid" aria-label="Recommended JWT Secret bit lengths">
      <button
        v-for="option in quickOptions"
        :key="option.bits"
        type="button"
        :class="['quick-card', { active: selectedBits === option.bits }]"
        @click="selectedBits = option.bits"
      >
        <strong>{{ option.bits }} bits</strong>
        <span>{{ option.info }}</span>
      </button>
    </div>

    <div class="bit-selector">
      <div class="selector-label">
        <label id="bit-selector-label">Custom Bit Length</label>
        <strong>{{ selectedBits }} bits</strong>
      </div>
      <div class="bit-scroll" role="group" aria-labelledby="bit-selector-label">
        <button
          v-for="bits in bitOptions"
          :key="bits"
          type="button"
          :class="['bit-chip', { active: selectedBits === bits }]"
          :aria-pressed="selectedBits === bits"
          @click="selectedBits = bits"
        >
          {{ bits }}
        </button>
      </div>
    </div>

    <div class="output-block" aria-live="polite">
      <span class="output-label">JWT Secret</span>
      <span class="output-value">{{ displayedSecret }}</span>
    </div>

    <dl class="metadata-grid">
      <div>
        <dt>Selected bits</dt>
        <dd>{{ secret.bits }}</dd>
      </div>
      <div>
        <dt>Bytes</dt>
        <dd>{{ secret.bytes }}</dd>
      </div>
      <div>
        <dt>Format</dt>
        <dd>{{ secret.format }}</dd>
      </div>
    </dl>

    <label class="toggle-row">
      <input v-model="showFullSecret" type="checkbox" />
      <span>Show full secret</span>
    </label>

    <div class="actions">
      <CopyButton :value="secret.value" label="Copy secret" aria-label="Copy full JWT Secret" />
      <button class="button primary" type="button" @click="regenerate">Generate new secret</button>
    </div>
  </section>
</template>

<style scoped>
.simple {
  display: grid;
  gap: 0.35rem;
}

.panel-copy {
  margin: 0;
  color: var(--muted);
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.quick-card {
  border: 1px solid var(--border);
  border-radius: 1rem;
  background: var(--surface-strong);
  color: var(--muted);
  padding: 0.9rem;
  display: grid;
  gap: 0.25rem;
  text-align: left;
  cursor: pointer;
}

.quick-card strong {
  color: var(--text);
  font-family: var(--mono);
}

.quick-card.active {
  border-color: var(--accent-muted);
  background: var(--accent-soft);
}

.bit-selector {
  display: grid;
  gap: 0.7rem;
}

.selector-label {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: var(--muted);
}

.selector-label strong {
  color: var(--text);
  font-family: var(--mono);
}

.bit-scroll {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding: 0.25rem 0 0.75rem;
  scrollbar-color: var(--border) transparent;
}

.bit-chip {
  flex: 0 0 auto;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-strong);
  color: var(--muted);
  min-width: 3.9rem;
  padding: 0.55rem 0.75rem;
  cursor: pointer;
  font-family: var(--mono);
}

.bit-chip.active {
  color: var(--text);
  border-color: var(--accent-muted);
  background: var(--accent-soft);
}

.metadata-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  margin: 0;
}

.metadata-grid div {
  background: var(--surface-strong);
  border: 1px solid var(--border);
  border-radius: 0.85rem;
  padding: 0.75rem;
}

.metadata-grid dt {
  color: var(--muted);
  font-size: 0.78rem;
}

.metadata-grid dd {
  margin: 0.2rem 0 0;
  color: var(--text);
  font-family: var(--mono);
}

.toggle-row {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  color: var(--text);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

@media (max-width: 720px) {
  .quick-grid,
  .metadata-grid {
    grid-template-columns: 1fr;
  }
}
</style>
