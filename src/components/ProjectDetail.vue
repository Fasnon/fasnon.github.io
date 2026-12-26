<script setup lang="ts">
import { nextTick, ref } from 'vue'
import type { Project } from '../data/projects'
import StackTag from './StackTag.vue'

const dialog = ref<HTMLDialogElement | null>(null)
const project = ref<Project | null>(null)

async function open(value: Project) {
  project.value = value
  await nextTick()
  dialog.value?.showModal()
}

function close() {
  dialog.value?.close()
}

function onBackdropClick(event: MouseEvent) {
  if (event.target === dialog.value) close()
}

function onClose() {
  project.value = null
}

defineExpose({ open })
</script>

<template>
  <dialog
    ref="dialog"
    aria-labelledby="project-detail-title"
    class="w-[calc(100%-32px)] max-w-[900px] max-h-[calc(100vh-48px)] m-auto p-0 overflow-y-auto rounded-lg border-0 bg-white text-mahogany shadow-2xl backdrop:bg-[#20251e]/60"
    @click="onBackdropClick"
    @close="onClose"
  >
    <div v-if="project" class="grid md:grid-cols-[0.95fr_1fr] min-h-[435px]">
      <div
        class="min-w-0 min-h-[215px] sm:min-h-[280px] md:min-h-[435px] flex items-center justify-center p-5 md:p-7"
        :class="['sg-infoleague', 'figglespeak'].includes(project.id) ? 'bg-[#222620]' : 'bg-gradient-to-br from-muted-green to-muted-peach'"
      >
        <img
          v-if="project.image"
          :src="project.image"
          :alt="project.imageAlt ?? project.title"
          class="w-full max-h-[430px] object-contain rounded-md shadow-md"
        />
        <img
          v-else-if="project.placeholderIcon"
          :src="project.placeholderIcon"
          alt=""
          class="w-24 h-24 object-contain opacity-60"
        />
      </div>

      <div class="flex flex-col p-6 sm:p-8">
        <div class="flex items-start gap-6">
          <h2 id="project-detail-title" class="flex-1 text-[26px] sm:text-[32px] leading-tight font-semibold">
            {{ project.title }}
          </h2>
          <button
            type="button"
            class="shrink-0 w-9 h-9 rounded border border-mahogany/15 text-2xl leading-none hover:bg-muted-green focus-visible:outline-2 focus-visible:outline-right-green"
            aria-label="Close project details"
            @click="close"
          >
            ×
          </button>
        </div>

        <p class="mt-5 text-[15px] sm:text-base leading-relaxed text-mahogany/85">
          {{ project.description }}
        </p>

        <ul v-if="project.metrics?.length" class="flex flex-wrap gap-x-7 gap-y-4 mt-6" aria-label="Project impact">
          <li v-for="metric in project.metrics" :key="metric.label">
            <strong class="block text-[23px] leading-tight font-semibold">{{ metric.value }}</strong>
            <span class="text-xs text-mahogany/70">{{ metric.label }}</span>
          </li>
        </ul>

        <div class="flex flex-wrap gap-2 mt-6" aria-label="Technologies and topics">
          <StackTag v-for="tag in project.tags" :key="tag.label" :label="tag.label" />
        </div>

        <div class="flex flex-wrap gap-x-6 gap-y-2 mt-auto pt-8">
          <a
            v-if="project.links.live"
            :href="project.links.live"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center min-h-11 text-sm font-medium underline underline-offset-4 hover:text-right-green focus-visible:outline-2 focus-visible:outline-right-green"
          >
            Visit project <span class="ml-1" aria-hidden="true">↗</span>
          </a>
          <a
            v-if="project.links.repo"
            :href="project.links.repo"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center min-h-11 text-sm font-medium underline underline-offset-4 hover:text-right-green focus-visible:outline-2 focus-visible:outline-right-green"
          >
            GitHub <span class="ml-1" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  </dialog>
</template>
