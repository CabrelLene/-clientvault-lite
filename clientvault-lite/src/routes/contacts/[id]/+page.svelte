<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { contactsStore } from '$lib/stores/contacts';

  onMount(() => {
    contactsStore.init();
  });

  $: id = $page.params.id;
  $: contact = $contactsStore.find((c) => c.id === id) ?? null;
</script>

<a class="back" href="/contacts">← Retour</a>

{#if !contact}
  <h1>Contact introuvable</h1>
  <p class="muted">Soit l’ID n’existe pas, soit tu as tout supprimé.</p>
{:else}
  <h1>{contact.name}</h1>
  <p class="muted">{contact.email}{#if contact.company} • {contact.company}{/if}</p>

  {#if contact.tags.length}
    <div class="tags">
      {#each contact.tags as t}
        <span class="tag">{t}</span>
      {/each}
    </div>
  {/if}

  <div class="card">
    <div><span class="k">ID</span> <span class="v">{contact.id}</span></div>
    <div><span class="k">Créé</span> <span class="v">{new Date(contact.createdAt).toLocaleString()}</span></div>
  </div>
{/if}

<style>
  .back{ display:inline-block; margin:16px 0; text-decoration:none; opacity:.85; }
  .back:hover{ text-decoration:underline; }
  h1{ margin:0; font-size:1.8rem; }
  .muted{ opacity:.75; margin:.5rem 0 0; }

  .tags{ display:flex; flex-wrap:wrap; gap:6px; margin:14px 0 0; }
  .tag{
    font-size:.78rem;
    padding:6px 10px;
    border-radius:999px;
    border:1px solid rgba(255,255,255,.14);
    opacity:.9;
  }

  .card{
    margin-top:16px;
    padding:16px;
    border-radius:16px;
    border:1px solid rgba(255,255,255,.12);
    background: rgba(255,255,255,.06);
    backdrop-filter: blur(10px);
    display:grid;
    gap:10px;
  }
  .k{ opacity:.7; display:inline-block; width:70px; }
  .v{ font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; font-size:.92rem; }
</style>
