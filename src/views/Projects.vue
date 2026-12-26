<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import ProjectCard from '../components/ProjectCard.vue'
import ProjectDetail from '../components/ProjectDetail.vue'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'

const showAll = ref(false)
const detail = ref<InstanceType<typeof ProjectDetail> | null>(null)

const cols = ref(2)
function updateCols() {
  if (window.innerWidth >= 1280) cols.value = 4
  else if (window.innerWidth >= 1024) cols.value = 3
  else if (window.innerWidth >= 640) cols.value = 2
  else cols.value = 1
}
onMounted(() => { updateCols(); window.addEventListener('resize', updateCols) })
onUnmounted(() => window.removeEventListener('resize', updateCols))

const visibleProjects = computed(() => showAll.value ? projects : projects.slice(0, cols.value))

function openProject(project: Project) {
  detail.value?.open(project)
}
</script>

<template>
  <section class="min-h-[calc(100vh-100px)] max-sm:min-h-[calc(100vh-56px)] pt-12 pb-16 bg-muted-peach">
    <div class="w-full px-6 lg:pl-40 lg:pr-16">
      <h2 class="font-semibold text-4xl mb-12">Projects</h2>

      <TransitionGroup
        name="card"
        tag="div"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10"
      >
        <ProjectCard
          v-for="(project, index) in visibleProjects"
          :key="project.id"
          :project="project"
          :imageFirst="index % 2 === 0"
          @open="openProject"
        />
      </TransitionGroup>

      <div v-if="projects.length > cols" class="mt-10 text-center">
        <button
          @click="showAll = !showAll"
          class="px-6 py-2 border border-mahogany text-mahogany font-medium hover:bg-mahogany hover:text-neutral-50 focus-visible:outline-2 focus-visible:outline-right-green transition-colors duration-200 rounded"
        >
          {{ showAll ? 'Show less' : 'Show more' }}
        </button>
      </div>
    </div>

    <ProjectDetail ref="detail" />
  </section>
</template>

<style scoped>
.card-enter-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.card-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.card-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.card-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (prefers-reduced-motion: reduce) {
  .card-enter-active,
  .card-leave-active {
    transition: none;
  }
}
</style>
