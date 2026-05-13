<script setup lang="ts">
import { computed, ref } from 'vue'
import { estimatePasswordStrength } from '../utils/passwordStrength'

const password = ref('')
const isVisible = ref(false)
const estimate = computed(() => estimatePasswordStrength(password.value))
const meterValue = computed(() => {
  if (estimate.value.strength === 'Strong') return 100
  if (estimate.value.strength === 'Reasonable') return 66
  if (estimate.value.strength === 'Weak') return 40
  return 16
})
</script>

<template>
  <section class="tool-panel" aria-labelledby="strength-heading">
    <div class="panel-heading simple">
      <p class="eyebrow">manual analysis</p>
      <h2 id="strength-heading">Password Strength Tester</h2>
      <p class="panel-copy">Estimate a password locally. It is not stored, logged, or sent anywhere.</p>
    </div>

    <label class="field password-field">
      <span>Password to estimate</span>
      <span class="input-row">
        <input
          v-model="password"
          :type="isVisible ? 'text' : 'password'"
          autocomplete="off"
          spellcheck="false"
          placeholder="Enter a password"
        />
        <button class="button secondary" type="button" @click="isVisible = !isVisible">
          {{ isVisible ? 'Hide' : 'Show' }}
        </button>
      </span>
    </label>

    <div class="strength-card" :data-strength="estimate.strength">
      <div class="strength-topline">
        <span>Strength</span>
        <strong>{{ estimate.strength }}</strong>
      </div>
      <div class="meter" aria-hidden="true">
        <span :style="{ width: `${meterValue}%` }"></span>
      </div>
      <dl class="stats-grid">
        <div>
          <dt>Length</dt>
          <dd>{{ estimate.length }}</dd>
        </div>
        <div>
          <dt>Entropy</dt>
          <dd>{{ estimate.entropy.toFixed(2) }} bits</dd>
        </div>
        <div>
          <dt>Charset Size</dt>
          <dd>{{ estimate.charsetSize }}</dd>
        </div>
      </dl>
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
  max-width: 62ch;
}

.field {
  display: grid;
  gap: 0.55rem;
  color: var(--muted);
}

.input-row {
  display: flex;
  gap: 0.65rem;
}

.input-row input {
  flex: 1;
}

.strength-card {
  display: grid;
  gap: 0.9rem;
  border: 1px solid var(--border);
  background: var(--surface-strong);
  border-radius: 1rem;
  padding: 1rem;
}

.strength-topline {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: var(--muted);
}

.strength-topline strong {
  color: var(--text);
}

.meter {
  height: 0.55rem;
  overflow: hidden;
  border-radius: 999px;
  background: var(--surface);
}

.meter span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--accent);
  transition: width 180ms ease-out;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  margin: 0;
}

.stats-grid div {
  border: 1px solid var(--border);
  border-radius: 0.85rem;
  padding: 0.8rem;
  background: var(--surface);
}

.stats-grid dt {
  color: var(--muted);
  font-size: 0.78rem;
}

.stats-grid dd {
  margin: 0.25rem 0 0;
  font-family: var(--mono);
  color: var(--text);
}

@media (max-width: 620px) {
  .input-row {
    flex-direction: column;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
