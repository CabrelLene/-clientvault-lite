<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import type { Contact } from '$lib/types/contact';

  export let contacts: Contact[] = [];

  const dispatch = createEventDispatcher<{
    edit: Contact;
    remove: string;
  }>();
</script>

<h2>Liste ({contacts.length})</h2>

{#if contacts.length === 0}
  <p class="muted">Aucun contact.</p>
{:else}
  <ul class="list">
    {#each contacts as c (c.id)}
      <li class="item">
        <div class="meta">
          <a class="name" href={`/contacts/${c.id}`}>{c.name}</a>
          <div class="sub">{c.email}{#if c.company} • {c.company}{/if}</div>

          {#if c.tags.length}
            <div class="tags">
              {#each c.tags as t}
                <span class="tag">{t}</span>
              {/each}
            </div>
          {/if}
        </div>

        <div class="rowActions">
          <button class="iconBtn" type="button" on:click={() => dispatch('edit', c)}>✏️</button>
          <button class="iconBtn danger" type="button" on:click={() => dispatch('remove', c.id)}>🗑️</button>
        </div>
      </li>
    {/each}
  </ul>
{/if}

<style>
  h2{ margin:0 0 12px; font-size:1.1rem; }
  .muted{ opacity:.75; }
  .list{ list-style:none; padding:0; margin:0; display:grid; gap:10px; }
  .item{
    display:flex;
    align-items:flex-start;
    justify-content:space-between;
    gap:10px;
    padding:12px;
    border-radius:14px;
    border:1px solid rgba(255,255,255,.10);
    background: rgba(255,255,255,.04);
  }
  .name{ font-weight:700; text-decoration:none; }
  .name:hover{ text-decoration:underline; }
  .sub{ opacity:.8; font-size:.9rem; margin-top:3px; }
  .tags{ display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
  .tag{
    font-size:.78rem;
    padding:5px 8px;
    border-radius:999px;
    border:1px solid rgba(255,255,255,.14);
    opacity:.9;
  }
  .rowActions{ display:flex; gap:8px; }
  .iconBtn{
    border-radius:12px;
    border:1px solid rgba(255,255,255,.12);
    background: rgba(255,255,255,.06);
    cursor:pointer;
    padding:8px 10px;
  }
  .iconBtn.danger{
    border-color: rgba(255,80,80,.28);
    background: rgba(255,80,80,.10);
  }
</style>
