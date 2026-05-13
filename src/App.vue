<script setup lang="ts">
import { computed, ref } from 'vue'
import JwtSecretGenerator from './components/JwtSecretGenerator.vue'
import PasswordGenerator from './components/PasswordGenerator.vue'
import PasswordStrengthTester from './components/PasswordStrengthTester.vue'

type ActiveSection = 'password' | 'strength' | 'jwt'

const sections: Array<{ id: ActiveSection; label: string }> = [
  { id: 'password', label: 'Random Password Generator' },
  { id: 'strength', label: 'Password Strength Tester' },
  { id: 'jwt', label: 'JWT Secrets Generator' },
]

const activeSection = ref<ActiveSection>('password')
const activeSectionLabel = computed(
  () => sections.find((section) => section.id === activeSection.value)?.label ?? sections[0].label,
)
</script>

<template>
  <div class="app-shell">
    <header class="hero">
      <div class="hero-kicker">browser-only crypto workbench</div>
      <div class="hero-grid">
        <div>
          <h1>Password & JWT Secret Generator</h1>
          <p>
            Generate passwords, PINs, and JWT signing secrets locally.
            Nothing generated here is stored, logged, or sent to a server.
          </p>
        </div>
      </div>
    </header>

    <nav class="section-menu" aria-label="Choose generator section">
      <button
        v-for="section in sections"
        :key="section.id"
        type="button"
        :class="['section-menu-button', { active: activeSection === section.id }]"
        :aria-pressed="activeSection === section.id"
        @click="activeSection = section.id"
      >
        {{ section.label }}
      </button>
    </nav>

    <main class="workbench" :aria-label="activeSectionLabel">
      <div class="active-tool-column">
        <PasswordGenerator v-if="activeSection === 'password'" />
        <PasswordStrengthTester v-else-if="activeSection === 'strength'" />
        <JwtSecretGenerator v-else />
      </div>
      <aside class="secondary-column">
        <section class="tool-panel notes" aria-labelledby="privacy-heading">
          <p class="eyebrow">privacy note</p>
          <h2 id="privacy-heading">Generated locally</h2>
          <p>
            Generated passwords and secrets are created locally in your browser.
          </p>
          <ul>
            <li>No analytics.</li>
            <li>No browser storage.</li>
            <li>No secret API calls.</li>
          </ul>
        </section>
      </aside>
    </main>

    <footer class="footer">
      <span class="builder-credit">Built by: abdtirtayasa24</span>
      <span class="footer-links" aria-label="Social links">
        <a
          class="social-link"
          href="https://github.com/abdtirtayasa24/"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="GitHub profile for abdtirtayasa24"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
            <path
              d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.86 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.9c-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.67.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 5.94c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.95.68 1.92v2.84c0 .27.18.59.69.49A10.08 10.08 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z"
            />
          </svg>
          <span>GitHub</span>
        </a>
        <a
          class="social-link"
          href="https://www.linkedin.com/in/abdtirtayasa241099/"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="LinkedIn profile for abdtirtayasa24"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
            <path
              d="M5.34 8.96H2.67v12.06h2.67V8.96ZM5.5 5.23A1.55 1.55 0 1 0 2.4 5.2a1.55 1.55 0 0 0 3.1.03Zm15.83 8.87c0-3.24-1.73-5.34-4.42-5.34-1.52 0-2.54.83-2.96 1.61h-.04V8.96h-2.56v12.06h2.67v-5.97c0-1.57.3-3.09 2.24-3.09 1.91 0 1.94 1.79 1.94 3.19v5.87h2.67V14.1Z"
            />
          </svg>
          <span>LinkedIn</span>
        </a>
      </span>
    </footer>
  </div>
</template>
