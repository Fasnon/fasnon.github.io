<script setup lang="ts">
import { Handle, Position } from '@vue-flow/core'
import type { TimelineLane } from '../data/timeline'

export interface StoryNodeData {
  title: string
  role?: string
  period: string
  lane: TimelineLane
  active: boolean
  logo: string
  logoShape?: 'cover' | 'wordmark'
  spanWidth?: number
  spanStartYear?: number
}

defineProps<{
  id: string
  data: StoryNodeData
}>()

const emit = defineEmits<{ select: [id: string] }>()
</script>

<template>
  <div class="story-node" :class="[`story-node--${data.lane}`, { 'story-node--active': data.active, 'story-node--span': data.spanWidth }]" :style="data.spanWidth ? { width: `${data.spanWidth}px` } : undefined">
    <Handle type="target" :position="Position.Left" :connectable="false" class="story-handle" />
    <button type="button" class="story-node__button" :aria-pressed="data.active" @click.stop="emit('select', id)">
      <span v-if="data.spanWidth" class="story-node__origin">{{ data.spanStartYear }}</span>
      <span class="story-node__content">
        <span class="story-node__top">
          <span class="story-node__logo" :class="{ 'story-node__logo--wordmark': data.logoShape === 'wordmark' }">
            <img :src="data.logo" alt="" :class="{ 'story-node__logo-image--cover': data.logoShape === 'cover' }" />
          </span>
          <span class="story-node__period">{{ data.period }}</span>
        </span>
        <strong class="story-node__title">{{ data.title }}</strong>
        <span v-if="data.role" class="story-node__role">{{ data.role }}</span>
        <span class="story-node__prompt">Explore <span aria-hidden="true">↗</span></span>
      </span>
    </button>
    <Handle type="source" :position="Position.Right" :connectable="false" class="story-handle" />
  </div>
</template>

<style scoped>
.story-node {
  width: 230px;
  height: 182px;
  position: relative;
  border-radius: 14px;
  background: #fffdfa;
  border: 1px solid rgba(60, 61, 55, .15);
  box-shadow: 0 10px 26px rgba(42, 54, 43, .08);
  transition: box-shadow .2s ease, border-color .2s ease;
}
.story-node:hover, .story-node--active {
  box-shadow: 0 16px 30px rgba(42, 54, 43, .16);
}
.story-node--active { border-color: #496a4c; }
.story-node--education { border-top: 5px solid #879d7b; }
.story-node--experience { border-top: 5px solid #3d644f; }
.story-node--project { border-top: 5px solid #c98b27; }
.story-node__button {
  width: 100%;
  height: 100%;
  display: flex;
  text-align: left;
  cursor: pointer;
  border-radius: 12px;
}
.story-node__button:focus-visible { outline: 3px solid #b77b24; outline-offset: 4px; }
.story-node__content { width: 100%; height: 100%; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 12px 14px 10px; }
.story-node__top { display: flex; align-items: center; justify-content: space-between; gap: 9px; width: 100%; }
.story-node__logo { position: relative; flex: 0 0 40px; display: grid; place-items: center; width: 40px; height: 40px; overflow: hidden; border-radius: 10px; background: #f2f4ef; border: 1px solid #e3e8df; }
.story-node__logo--wordmark { flex-basis: 96px; width: 96px; }
.story-node__logo img { width: 100%; height: 100%; object-fit: contain; padding: 4px; }
.story-node__logo--wordmark img { position: absolute; top: 50%; left: 50%; width: 100%; height: auto; max-width: none; padding: 0; transform: translate(-50%, -50%); }
.story-node__logo img.story-node__logo-image--cover { object-fit: cover; padding: 0; }
.story-node__period { font-size: 10px; line-height: 1.25; text-align: right; color: #617164; font-weight: 700; }
.story-node__title { font-size: 16px; line-height: 1.2; font-weight: 600; color: #303c32; }
.story-node__role { font-size: 12px; line-height: 1.3; color: #5e675e; }
.story-node__prompt { margin-top: auto; padding-top: 4px; font-size: 11px; font-weight: 700; color: #43644d; }
.story-handle { opacity: 0; pointer-events: none; }
.story-node--span { border: 0; background: transparent; box-shadow: none; }
.story-node--span:hover, .story-node--span.story-node--active { box-shadow: none; }
.story-node--span::before { content: ''; position: absolute; top: 87px; left: 12px; right: 218px; height: 8px; border-radius: 99px; background: linear-gradient(90deg, #a6bda4, #6c906f); box-shadow: 0 0 0 5px rgba(166, 189, 164, .14); }
.story-node--span::after { content: ''; position: absolute; top: 83px; left: 9px; width: 16px; height: 16px; border-radius: 50%; background: #6c906f; border: 3px solid #f8faf6; }
.story-node--span .story-node__button { justify-content: flex-end; position: relative; z-index: 1; }
.story-node--span .story-node__content { width: 230px; flex: 0 0 230px; border: 1px solid #a6bda4; border-top: 5px solid #879d7b; border-radius: 14px; background: #fffdfa; box-shadow: 0 10px 26px rgba(42, 54, 43, .1); }
.story-node--span.story-node--active .story-node__content, .story-node--span:hover .story-node__content { box-shadow: 0 16px 30px rgba(42, 54, 43, .16); border-color: #496a4c; }
.story-node__origin { position: absolute; left: 2px; top: 54px; z-index: 2; padding: 3px 8px; border-radius: 5px; background: #f8faf6; color: #527558; font-size: 11px; font-weight: 800; }
</style>
