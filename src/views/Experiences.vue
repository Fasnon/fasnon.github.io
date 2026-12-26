<script setup lang="ts">
import { computed, ref } from 'vue'
import { VueFlow, type Edge, type Node, type NodeMouseEvent, type VueFlowStore } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'
import '@vue-flow/controls/dist/style.css'
import TimelineDetail from '../components/TimelineDetail.vue'
import TimelineNode, { type StoryNodeData } from '../components/TimelineNode.vue'
import { timeline, type TimelineLane } from '../data/timeline'

const laneY: Record<TimelineLane, number> = { education: 75, experience: 275, project: 475 }
// A consistent scale keeps overlapping education and work periods aligned.
const yearX: Record<number, number> = { 2018: 0, 2021: 840, 2022: 1120, 2023: 1400, 2024: 1680, 2025: 1960, 2026: 2240 }
const activeId = ref<string | null>(null)
const mobileOpenId = ref<string | null>(null)
const activeEntry = computed(() => timeline.find(entry => entry.id === activeId.value) ?? null)
const chronologicalEntries = [...timeline].sort((a, b) => a.order - b.order)

const flowNodes = computed<Node[]>(() => timeline.map(entry => ({
  id: entry.id,
  type: 'story',
  position: { x: yearX[entry.year] ?? 0, y: laneY[entry.lane] },
  width: entry.spanEndYear ? (yearX[entry.spanEndYear] ?? 0) - (yearX[entry.year] ?? 0) + 230 : 230,
  height: 182,
  draggable: false,
  selectable: false,
  data: {
    title: entry.cardTitle ?? entry.title,
    role: entry.cardRole ?? entry.role,
    period: entry.period,
    lane: entry.lane,
    active: activeId.value === entry.id,
    logo: entry.logo,
    logoShape: entry.logoShape,
    spanWidth: entry.spanEndYear ? (yearX[entry.spanEndYear] ?? 0) - (yearX[entry.year] ?? 0) + 230 : undefined,
    spanStartYear: entry.spanEndYear ? entry.year : undefined,
  },
})))

const paths: { source: string; target: string; lane: TimelineLane }[] = [
  { source: 'nush', target: 'nus', lane: 'education' },
  { source: 'nus-research', target: 'temasek', lane: 'experience' },
  { source: 'temasek', target: 'dis', lane: 'experience' },
  { source: 'dis', target: 'pragnition', lane: 'experience' },
  { source: 'nush-tours', target: 'figglespeak', lane: 'project' },
  { source: 'figglespeak', target: 'sil', lane: 'project' },
]

const flowEdges = computed<Edge[]>(() => paths.map(path => ({
    id: `${path.source}-${path.target}`,
    source: path.source,
    target: path.target,
    type: path.lane === 'experience' ? 'straight' : 'smoothstep',
    selectable: false,
    style: {
      stroke: path.lane === 'project' ? '#c98b27' : path.lane === 'education' ? '#91a984' : '#53715d',
      strokeWidth: path.source === activeId.value || path.target === activeId.value ? 3 : 2,
      opacity: path.source === activeId.value || path.target === activeId.value ? 1 : .55,
      strokeDasharray: path.lane === 'experience' ? undefined : '6 6',
    },
  })))

let flow: VueFlowStore | null = null

function onFlowInit(instance: VueFlowStore) {
  flow = instance
  // Start near the present; the canvas remains pannable for earlier years.
  void flow.setCenter(2200, 350, { zoom: .82 })
}

function selectEntry(id: string) { activeId.value = activeId.value === id ? null : id }

function onNodeClick({ node }: NodeMouseEvent) { selectEntry(node.id) }

function clearSelection() { activeId.value = null }

function toggleMobileEntry(id: string) {
  const opening = mobileOpenId.value !== id
  activeId.value = opening ? id : null
  mobileOpenId.value = opening ? id : null
}

function jumpToNow(event: MouseEvent) {
  activeId.value = 'pragnition'
  mobileOpenId.value = 'pragnition'
  if (window.innerWidth > 900) {
    event.preventDefault()
    void flow?.setCenter((yearX[2026] ?? 0) + 115, 350, { zoom: .82, duration: 500 })
  }
}
</script>

<template>
  <section class="experience-section">
    <div class="experience-wrap">
      <div class="experience-heading">
        <h2>My Experiences</h2>
        <a href="#experience-now" class="jump-now" @click="jumpToNow">Jump to Now <span aria-hidden="true">↗</span></a>
      </div>

      <div class="timeline-desktop" :class="{ 'timeline-desktop--selected': activeEntry }">
        <div class="timeline-map">
          <VueFlow class="story-flow" :nodes="flowNodes" :edges="flowEdges"
            :nodes-draggable="false" :nodes-connectable="false" :edges-updatable="false"
            :elements-selectable="false" :zoom-on-scroll="false" :zoom-on-double-click="false"
            :prevent-scrolling="false" :min-zoom=".55" :max-zoom="1.2" @pane-ready="onFlowInit" @node-click="onNodeClick" @pane-click="clearSelection">
            <template #node-story="props">
              <TimelineNode :id="props.id" :data="props.data as unknown as StoryNodeData" @select="selectEntry" />
            </template>
            <Background :gap="24" color="#cbd8ca" />
            <Controls :show-interactive="false" position="bottom-right" />
          </VueFlow>
        </div>
        <Transition name="detail-panel">
          <aside v-if="activeEntry" class="detail-panel" aria-live="polite">
            <button type="button" class="detail-panel__close" aria-label="Close details" @click="clearSelection">×</button>
            <TimelineDetail :key="activeEntry.id" :entry="activeEntry" />
          </aside>
        </Transition>
      </div>

      <div class="timeline-mobile">
        <article v-for="entry in chronologicalEntries" :id="entry.id === 'pragnition' ? 'experience-now' : undefined" :key="entry.id" class="mobile-stop" :class="`mobile-stop--${entry.lane}`">
          <button type="button" class="mobile-stop__button" :aria-expanded="mobileOpenId === entry.id" @click="toggleMobileEntry(entry.id)">
            <span class="mobile-stop__date">{{ entry.period }}</span>
            <span class="mobile-stop__main">
              <span class="mobile-stop__logo" :class="{ 'mobile-stop__logo--wordmark': entry.logoShape === 'wordmark' }"><img :src="entry.logo" alt="" /></span>
              <span class="mobile-stop__text"><strong>{{ entry.title }}</strong><span class="mobile-stop__role">{{ entry.role }}</span></span>
            </span>
            <span class="mobile-stop__chevron" aria-hidden="true">{{ mobileOpenId === entry.id ? '−' : '+' }}</span>
          </button>
          <div v-if="mobileOpenId === entry.id" class="mobile-stop__detail"><TimelineDetail :entry="entry" /></div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience-section { min-height: calc(100vh - 100px); background: #d9e4db; padding: 48px 0 64px; color: #3c3d37; }
.experience-wrap { width: 100%; margin: 0 auto; padding: 0 24px; }
.experience-heading { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 12px 24px; margin-bottom: 48px; }
.experience-heading h2 { font-size: 2.25rem; line-height: 2.5rem; font-weight: 600; }
.jump-now { display: inline-flex; align-items: center; gap: 5px; color: #416149; font-size: 14px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
.jump-now:hover { color: #3c3d37; }
.jump-now:focus-visible, .mobile-stop__button:focus-visible { outline: 3px solid #b77b24; outline-offset: 3px; }
.timeline-desktop { display: grid; grid-template-columns: minmax(0, 1fr) 0px; column-gap: 0; align-items: stretch; transition: grid-template-columns .38s cubic-bezier(.22, 1, .36, 1), column-gap .38s cubic-bezier(.22, 1, .36, 1); }
.timeline-desktop--selected { grid-template-columns: minmax(0, 1fr) 350px; column-gap: 14px; }
.timeline-map, .detail-panel { overflow: hidden; border: 1px solid rgba(54, 83, 57, .13); border-radius: 20px; background: #f8faf6; box-shadow: 0 14px 36px rgba(38, 66, 44, .07); }
.timeline-map { position: relative; min-width: 0; height: 690px; }
.story-flow { width: 100%; height: 100%; }
.detail-panel { position: relative; min-width: 0; padding: 22px 24px; overflow-x: hidden; overflow-y: auto; max-height: 690px; }
.detail-panel-enter-active, .detail-panel-leave-active { transition: opacity .28s ease, transform .38s cubic-bezier(.22, 1, .36, 1); }
.detail-panel-enter-from, .detail-panel-leave-to { opacity: 0; transform: translateX(24px); }
.detail-panel__close { position: absolute; top: 14px; right: 14px; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 8px; color: #54745b; font-size: 23px; line-height: 1; cursor: pointer; }
.detail-panel__close:hover { background: #edf2ea; }
.detail-panel__close:focus-visible { outline: 3px solid #b77b24; outline-offset: 2px; }
.timeline-mobile { display: none; }
:deep(.vue-flow__controls) { border-radius: 9px; overflow: hidden; box-shadow: 0 5px 15px rgba(42, 61, 43, .14); }
:deep(.vue-flow__controls-button) { background: #fffdfa; color: #416149; border-color: #e1e9df; }
@media (prefers-reduced-motion: reduce) {
  .timeline-desktop, .detail-panel-enter-active, .detail-panel-leave-active { transition: none; }
}
@media (min-width: 1024px) { .experience-wrap { padding-left: 160px; padding-right: 64px; } }
@media (max-width: 900px) {
  .experience-section { min-height: calc(100vh - 56px); padding: 48px 0 64px; }
  .experience-heading { align-items: center; }
  .timeline-desktop { display: none; }
  .timeline-mobile { display: grid; gap: 14px; position: relative; padding-left: 18px; }
  .timeline-mobile::before { content: ''; position: absolute; top: 20px; bottom: 20px; left: 6px; width: 2px; background: #aac0aa; }
  .mobile-stop { position: relative; scroll-margin-top: 82px; border-radius: 14px; background: #f9fbf7; border: 1px solid #cddccc; box-shadow: 0 5px 16px rgba(38, 66, 44, .05); }
  .mobile-stop::before { content: ''; position: absolute; left: -18px; top: 27px; width: 14px; height: 14px; border: 3px solid #d9e4db; border-radius: 50%; background: #496d52; }
  .mobile-stop--education::before { background: #879d7b; }
  .mobile-stop--project::before { background: #c98b27; }
  .mobile-stop__button { width: 100%; position: relative; display: flex; flex-direction: column; gap: 7px; padding: 16px 40px 16px 17px; text-align: left; }
  .mobile-stop__date { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #627b65; font-weight: 800; }
  .mobile-stop__main { display: flex; align-items: center; gap: 11px; }
  .mobile-stop__logo { position: relative; flex: 0 0 42px; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 9px; background: #f0f4ee; border: 1px solid #dce6d8; overflow: hidden; }
  .mobile-stop__logo--wordmark { flex-basis: 96px; width: 96px; }
  .mobile-stop__logo img { width: 100%; height: 100%; object-fit: contain; padding: 4px; }
  .mobile-stop__logo--wordmark img { position: absolute; top: 50%; left: 50%; width: 100%; height: auto; max-width: none; padding: 0; transform: translate(-50%, -50%); }
  .mobile-stop__text { display: flex; flex-direction: column; gap: 3px; }
  .mobile-stop__button strong { font-size: 17px; line-height: 1.2; }
  .mobile-stop__role { font-size: 12px; color: #697568; }
  .mobile-stop__chevron { position: absolute; right: 16px; top: 18px; font-size: 22px; line-height: 1; color: #54745b; }
  .mobile-stop__detail { padding: 0 17px 22px; border-top: 1px solid #e0e9de; }
  .mobile-stop__detail :deep(.detail) { padding-top: 18px; }
}
</style>
