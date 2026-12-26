<script setup lang="ts">
import { computed } from 'vue'
import type { TimelineEntry } from '../data/timeline'
import { laneLabels } from '../data/timeline'

const props = defineProps<{ entry: TimelineEntry }>()

const semesterTotals = computed(() =>
  props.entry.semesters?.map(semester => ({
    label: semester.label,
    modules: semester.modules,
    total: semester.modules.reduce((sum, module) => sum + module.units, 0),
  })) ?? [],
)
</script>

<template>
  <div class="detail">
    <div class="detail__meta">
      <span class="detail__lane" :class="`detail__lane--${entry.lane}`">{{ laneLabels[entry.lane] }}</span>
      <span>{{ entry.period }}</span>
    </div>
    <div class="detail__identity">
      <span class="detail__logo" :class="{ 'detail__logo--wordmark': entry.logoShape === 'wordmark' }">
        <img :src="entry.logo" alt="" :class="{ 'detail__logo-image--cover': entry.logoShape === 'cover' }" />
      </span>
      <div>
        <h3 class="detail__title">{{ entry.title }}</h3>
        <p v-if="entry.role" class="detail__role">{{ entry.role }}</p>
      </div>
    </div>
    <p v-if="entry.summary" class="detail__summary">{{ entry.summary }}</p>

    <div v-if="entry.highlights.length" class="detail__section">
      <h4>What I did</h4>
      <ul>
        <li v-for="highlight in entry.highlights" :key="highlight">{{ highlight }}</li>
      </ul>
    </div>

    <div v-if="semesterTotals.length" class="detail__section detail__coursework">
      <h4>Coursework</h4>
      <div v-for="semester in semesterTotals" :key="semester.label" class="semester">
        <div class="semester__heading">
          <strong>{{ semester.label }}</strong>
          <span>{{ semester.total }} units</span>
        </div>
        <div class="module-list">
          <span v-for="module in semester.modules" :key="module.code" class="module-chip">
            {{ module.code }} <small>{{ module.units }}u</small>
          </span>
        </div>
      </div>
      <p v-if="entry.priorModules?.length" class="detail__prior">
        Cleared before Semester 1: {{ entry.priorModules.join(', ') }}
      </p>
    </div>

    <div v-if="entry.skills.length" class="detail__section">
      <h4>Focus</h4>
      <div class="skill-list">
        <span v-for="skill in entry.skills" :key="skill">{{ skill }}</span>
      </div>
    </div>

    <a v-if="entry.link" class="detail__link" :href="entry.link.href" target="_blank" rel="noopener noreferrer">
      {{ entry.link.label }} <span aria-hidden="true">↗</span>
    </a>
  </div>
</template>

<style scoped>
.detail { color: #3c3d37; }
.detail__meta { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; color: #627064; font-size: 12px; font-weight: 650; }
.detail__lane { padding: 5px 9px; border-radius: 999px; background: #dfe9df; color: #3e624c; }
.detail__lane--project { background: #f6e8d0; color: #865719; }
.detail__lane--education { background: #e7eedf; color: #5c7052; }
.detail__identity { display: flex; align-items: center; gap: 14px; margin-top: 18px; }
.detail__logo { position: relative; flex: 0 0 60px; display: grid; place-items: center; width: 60px; height: 60px; overflow: hidden; border-radius: 14px; background: #f0f4ee; border: 1px solid #dce6d8; }
.detail__logo--wordmark { flex-basis: 120px; width: 120px; }
.detail__logo img { width: 100%; height: 100%; object-fit: contain; padding: 5px; }
.detail__logo--wordmark img { position: absolute; top: 50%; left: 50%; width: 100%; height: auto; max-width: none; padding: 0; transform: translate(-50%, -50%); }
.detail__logo img.detail__logo-image--cover { object-fit: cover; padding: 0; }
.detail__title { font-size: clamp(1.5rem, 2vw, 2rem); font-weight: 600; line-height: 1.12; }
.detail__role { margin-top: 6px; font-size: 14px; color: #5f6d61; font-weight: 600; }
.detail__summary { margin-top: 18px; font-size: 15px; line-height: 1.6; }
.detail__section { margin-top: 25px; }
.detail__section h4 { margin-bottom: 11px; font-size: 11px; letter-spacing: .12em; text-transform: uppercase; font-weight: 800; color: #5c6d5b; }
.detail__section ul { padding-left: 18px; display: grid; gap: 8px; font-size: 13px; line-height: 1.5; }
.detail__section li::marker { color: #889e7a; }
.skill-list, .module-list { display: flex; flex-wrap: wrap; gap: 7px; }
.skill-list span, .module-chip { border-radius: 8px; padding: 6px 9px; background: #edf2ea; font-size: 12px; font-weight: 650; }
.semester { border: 1px solid #d8e2d6; border-radius: 12px; padding: 12px; background: #fbfcfa; }
.semester__heading { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 12px; font-size: 13px; }
.semester__heading span { color: #597154; font-weight: 750; }
.module-chip { background: #f0f2ed; }
.module-chip small { margin-left: 4px; color: #6e7c6b; }
.detail__prior { margin-top: 11px; font-size: 12px; line-height: 1.5; color: #677267; }
.detail__link { display: inline-flex; gap: 7px; align-items: center; margin-top: 26px; font-size: 13px; font-weight: 750; color: #335c3f; text-decoration: underline; text-underline-offset: 4px; }
.detail__link:focus-visible { outline: 2px solid #b77b24; outline-offset: 4px; }
</style>
