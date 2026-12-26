<template>
  <section class="min-h-[calc(100vh-100px)] max-sm:min-h-[calc(100vh-56px)] px-6 lg:pl-40 lg:pr-16">
    <div class="flex flex-col-reverse lg:flex-row gap-10 lg:gap-16">
      <div class="lg:basis-3/5 lg:pt-20">
        <h1 class="font-bold text-4xl sm:text-5xl lg:text-6xl">Hi, I'm <span class="text-tame-green">Dave Tan</span></h1>
        <div class="pt-8 lg:pt-12 text-base lg:text-lg font-medium max-w-3xl space-y-5 leading-relaxed">
          <p>I'm a Research Engineer at Pragnition Labs, building agentic AI solutions across healthcare, financial services and education. I'm also studying Computer Science at the National University of Singapore.</p>
          <p>My path has taken me through optimisation research, data automation and cyber threat intelligence. I enjoy turning complex problems into useful systems.</p>
          <p>Outside work and university, I build software and take part in Capture-the-Flag competitions to keep learning.</p>
        </div>
        <div class="pt-10 lg:pt-14">
          <a href="/resume" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-3 bg-tame-green text-neutral-50 pl-4 pr-10 py-2 text-lg lg:text-xl font-semibold hover:bg-right-green transition-colors">
            <img src="/arrow-right-fill.svg" alt="" class="h-10 w-10 lg:h-12 lg:w-12" />
            See my resume
          </a>
        </div>
      </div>
      <div class="lg:basis-2/5">
        <img src="/cover_photo.jpg" alt="Dave Tan" class="w-full h-full max-h-[680px] object-cover" />
      </div>
    </div>
  </section>
</template>
