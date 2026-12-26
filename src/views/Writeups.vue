<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'

type Writeup = {
  slug: string
  href: string
  title: string
  excerpt: string
  ctf: string
  cats: string[]
  datePosted: string
  favourite: boolean
}

type Feed = { version: number; writeups: Writeup[] }
type FeedState = 'loading' | 'ready' | 'error'

const feedState = ref<FeedState>('loading')
const writeups = ref<Writeup[]>([])
const randomWriteup = ref<Writeup | null>(null)
let requestController: AbortController | null = null

const newestFirst = computed(() =>
  [...writeups.value].sort((a, b) => b.datePosted.localeCompare(a.datePosted)),
)
const sections = computed(() => [
  { id: 'recent', heading: 'Recent', writeup: newestFirst.value[0] },
  { id: 'favourites', heading: 'My Favourites', writeup: newestFirst.value.find((entry) => entry.favourite) },
  { id: 'random', heading: 'Random', writeup: randomWriteup.value },
])

function isWriteup(value: unknown): value is Writeup {
  if (typeof value !== 'object' || value === null) return false
  const entry = value as Partial<Writeup>
  return typeof entry.slug === 'string'
    && typeof entry.href === 'string'
    && typeof entry.title === 'string'
    && typeof entry.excerpt === 'string'
    && typeof entry.ctf === 'string'
    && Array.isArray(entry.cats)
    && entry.cats.every((cat) => typeof cat === 'string')
    && typeof entry.datePosted === 'string'
    && typeof entry.favourite === 'boolean'
}

async function loadFeed() {
  requestController?.abort()
  const controller = new AbortController()
  requestController = controller
  feedState.value = 'loading'

  try {
    const response = await fetch(import.meta.env.DEV ? '/writeups.json' : '/blog/writeups.json', {
      signal: controller.signal,
    })
    if (!response.ok) throw new Error(`Feed request failed: ${response.status}`)

    const feed: Feed = await response.json()
    if (feed.version !== 1 || !Array.isArray(feed.writeups) || !feed.writeups.every(isWriteup)) {
      throw new Error('Invalid write-ups feed')
    }

    writeups.value = feed.writeups
    randomWriteup.value = null
    feedState.value = 'ready'
  } catch (error) {
    if (!controller.signal.aborted) {
      console.error('Could not load write-ups:', error)
      feedState.value = 'error'
    }
  }
}

function pickWriteup() {
  const choices = writeups.value.filter((entry) =>
    writeups.value.length === 1 || entry.slug !== randomWriteup.value?.slug,
  )
  if (!choices.length) return
  randomWriteup.value = choices[Math.floor(Math.random() * choices.length)]
  nextTick(() => document.getElementById('random-writeup-link')?.focus())
}

onMounted(loadFeed)
onUnmounted(() => requestController?.abort())
</script>

<template>
  <div class="writeups-page min-h-[calc(100vh-100px)] max-sm:min-h-[calc(100vh-56px)] bg-muted-plum px-6 pt-12 pb-16 lg:pl-40 lg:pr-16">
    <div class="flex flex-col gap-12 lg:flex-row lg:gap-16">
      <div class="min-w-0 lg:basis-1/2 lg:pr-4">
        <div class="font-semibold text-4xl">Write-ups</div>
        <div class="pt-12 text-lg font-medium ">I love solving problems. <br /><br />I have been participating in CTF competitions since 2022 as one of the three members of TOP PROGRAMMER 2005 DATABASE MAESTRO.<br /><br /></div>
        <div class="flex flex-col">
          <a class="text-lg" href="/blog"> Here are some write-ups on my <u>blog</u></a>
          <a class="mt-16" href="https://top-programmer-2005-database-maestro.surge.sh/">
            <button class="bg-tp2dm-savannah pl-4 pr-6 py-2 text-lg flex items-center gap-3  text-neutral-950 w-96 font-light hover:bg-[#ad771f] transition-colors">
              <img src="../../public/giraffe_head.png" alt="TP2DM Logo" class="h-12 w-12 mr-3">
              official TP2DM web page
            </button>
          </a>
          <a class="pt-8" href="https://ctftime.org/user/152999">
            <button class="bg-[#ff8981] pl-4 pr-6 py-2 text-lg flex items-center gap-3 text-neutral-950 w-96 font-light hover:bg-[#e6756d] transition-colors">
              <img src="../../public/CTFtime.png" alt="CTFtime Logo" class="h-12 w-12 mr-3">
              CTFtime/Fasnon
            </button>
          </a>
        </div>
      </div>
      <div class="flex min-w-0 flex-col gap-8 lg:basis-1/2">
        <section v-for="section in sections" :key="section.id" :aria-labelledby="`${section.id}-heading`">
          <p :id="`${section.id}-heading`">{{ section.heading }}</p>

          <div v-if="feedState === 'loading'" class="writeup-card" role="status">Loading write-ups…</div>
          <div v-else-if="feedState === 'error'" class="writeup-card" role="status">
            <span>Couldn’t load write-ups right now.</span>
            <button v-if="section.id === 'recent'" type="button" class="retry-button" @click="loadFeed">Try again</button>
          </div>
          <div v-else-if="writeups.length === 0" class="writeup-card">No write-ups available yet.</div>
          <div v-else-if="section.id === 'favourites' && !section.writeup" class="writeup-card">No favourites yet.</div>
          <template v-else-if="section.writeup">
            <a
              :id="section.id === 'random' ? 'random-writeup-link' : undefined"
              class="writeup-card writeup-link"
              :href="section.writeup.href"
            >
              <span class="card-copy">
                <span class="card-meta text-xs font-medium text-mahogany/80">{{ section.writeup.cats.join(' · ') }}<span v-if="section.writeup.cats.length && section.writeup.ctf"> · </span>{{ section.writeup.ctf }}</span>
                <span class="card-title text-sm font-semibold text-mahogany sm:text-base lg:text-lg">{{ section.writeup.title }}</span>
                <span class="card-excerpt text-[10px] leading-relaxed text-mahogany/80 sm:text-[11px] lg:text-xs">{{ section.writeup.excerpt }}</span>
              </span>
              <svg class="card-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </a>
            <button v-if="section.id === 'random'" type="button" class="pick-again" @click="pickWriteup">Pick another write-up</button>
          </template>
          <button v-else type="button" class="writeup-card writeup-link" @click="pickWriteup">
            <span class="card-copy">
              <span class="card-title text-sm font-semibold text-mahogany sm:text-base lg:text-lg">Pick a writeup</span>
              <span class="card-excerpt text-[10px] leading-relaxed text-mahogany/80 sm:text-[11px] lg:text-xs">Let chance choose the next read</span>
            </span>
            <svg class="card-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
section > p { margin-bottom: 0.6rem; }

.writeup-card {
  display: flex;
  width: 90%;
  max-width: 30rem;
  min-height: 5.75rem;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border: 2.5px dotted #3c3d37;
  border-radius: 0.375rem;
  padding: 0.75rem 0.875rem;
  color: #292c28;
  text-align: left;
}

.writeup-link {
  cursor: pointer;
  transition: background-color 160ms ease, transform 160ms ease;
}

.writeup-link:hover { transform: translateY(-2px); }
.writeup-link:focus-visible, .retry-button:focus-visible, .pick-again:focus-visible { outline: 3px solid #3c3d37; outline-offset: 3px; }

.card-copy { display: flex; min-width: 0; flex-direction: column; }
.card-meta { margin-bottom: 0.35rem; }
.card-title { overflow-wrap: anywhere; }
.card-excerpt { margin-top: 0.25rem; overflow-wrap: anywhere; }
.card-arrow { width: 1.5rem; height: 1.5rem; flex: none; }
.retry-button, .pick-again { text-decoration: underline; text-underline-offset: 0.2rem; }
.pick-again { margin-top: 0.6rem; padding: 0.25rem; }

.writeups-page :deep(a > button) { max-width: 100%; }

@media (prefers-reduced-motion: reduce) {
  .writeup-link { transition: none; }
  .writeup-link:hover { transform: none; }
}
</style>
