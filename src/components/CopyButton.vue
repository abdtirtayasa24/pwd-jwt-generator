<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(
  defineProps<{
    value: string
    label?: string
    ariaLabel?: string
  }>(),
  {
    label: 'Copy',
    ariaLabel: 'Copy value',
  },
)

const status = ref<'idle' | 'copied' | 'failed'>('idle')
let timeoutId: number | undefined

async function copyValue() {
  window.clearTimeout(timeoutId)

  try {
    await navigator.clipboard.writeText(props.value)
    status.value = 'copied'
  } catch {
    status.value = 'failed'
  }

  timeoutId = window.setTimeout(() => {
    status.value = 'idle'
  }, 1800)
}
</script>

<template>
  <span class="copy-control">
    <button class="button secondary" type="button" :aria-label="ariaLabel" @click="copyValue">
      {{ status === 'copied' ? 'Copied!' : label }}
    </button>
    <span v-if="status === 'failed'" class="copy-error" role="status">Copy failed</span>
  </span>
</template>

<style scoped>
.copy-control {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.copy-error {
  color: var(--danger);
  font-size: 0.82rem;
}
</style>
