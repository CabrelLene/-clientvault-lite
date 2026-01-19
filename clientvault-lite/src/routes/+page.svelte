<script lang="ts">
  import Card from '$lib/components/Card.svelte';
</script>

<section class="hero">
  <h1>ClientVault-lite</h1>
  <p>Mini CRM pour apprendre SvelteKit: routing, load, actions, auth, deploy.</p>
</section>

<section class="grid">
  <Card title="Contacts" subtitle="Lister, filtrer, consulter" href="/contacts">
    Gestion des leads et contacts (CRUD à venir).
    <svelte:fragment slot="actions">
      <span class="pill">Route</span>
      <span class="pill">UI</span>
    </svelte:fragment>
  </Card>

  <Card title="Notes" subtitle="Ajouts rapides, tags" href="/notes">
    Notes liées à un contact, tri, recherche.
    <svelte:fragment slot="actions">
      <span class="pill">Forms</span>
      <span class="pill">State</span>
    </svelte:fragment>
  </Card>

  <Card title="Paramètres" subtitle="Thème, profil" href="/settings">
    Préparation du layout et des pages protégées (plus tard).
    <svelte:fragment slot="actions">
      <span class="pill">Layout</span>
      <span class="pill">Auth</span>
    </svelte:fragment>
  </Card>
</section>

<style>
  .hero{ padding: 48px 0 22px; }
  h1{ font-size: 2.2rem; margin:0; }
  p{ opacity:.85; margin:.6rem 0 0; max-width: 60ch; }
  .grid{
    display:grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 16px;
    padding-bottom: 40px;
  }
  .pill{
    font-size:.8rem;
    padding:6px 10px;
    border-radius:999px;
    border:1px solid rgba(255,255,255,.14);
    opacity:.9;
  }
</style>
