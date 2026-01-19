<script lang="ts">
  import '../app.css';
</script>

<div class="container">
  <header class="nav">
    <div class="brand">ClientVault-lite</div>
    <nav class="links">
      <a href="/">Home</a>
      <a href="/contacts">Contacts</a>
      <a href="/notes">Notes</a>
      <a href="/settings">Paramètres</a>
    </nav>
  </header>

  <main>
    <slot />
  </main>

  <footer class="footer">
    Built with SvelteKit. Day 1: layout + card component.
  </footer>
</div>
