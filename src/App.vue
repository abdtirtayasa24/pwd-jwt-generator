<script setup lang="ts">
import JwtSecretGenerator from './components/JwtSecretGenerator.vue'
import PasswordGenerator from './components/PasswordGenerator.vue'
import PasswordStrengthTester from './components/PasswordStrengthTester.vue'
</script>

<template>
  <div class="app-shell">
    <header class="hero">
      <div class="hero-kicker">browser-only crypto workbench</div>
      <div class="hero-grid">
        <div>
          <h1>Password & JWT Secret Generator</h1>
          <p>
            Generate passwords, PINs, and JWT signing secrets locally with the Web Crypto API.
            Nothing generated here is stored, logged, or sent to a server.
          </p>
        </div>
        <aside class="trust-panel" aria-label="Privacy summary">
          <span class="status-dot" aria-hidden="true"></span>
          <strong>Local by default</strong>
          <p>Netlify Functions are only used for deployment health checks, not Generated Secrets.</p>
        </aside>
      </div>
    </header>

    <main class="workbench" aria-label="Generator tools">
      <div class="primary-column">
        <PasswordGenerator />
        <JwtSecretGenerator />
      </div>
      <aside class="secondary-column">
        <PasswordStrengthTester />
        <section class="tool-panel notes" aria-labelledby="privacy-heading">
          <p class="eyebrow">privacy note</p>
          <h2 id="privacy-heading">Generated locally</h2>
          <p>
            Generated passwords and secrets are created locally in your browser using
            <code>crypto.getRandomValues()</code>.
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
      Generated passwords and secrets are created locally in your browser.
    </footer>
  </div>
</template>
