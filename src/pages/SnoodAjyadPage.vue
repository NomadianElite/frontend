<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'

const { t, tm, locale } = useI18n()
const isDark = ref(false)
const isMobileMenuOpen = ref(false)

const MAP_QUERY = 'Snood+Ajyad+Hotel+Makkah'
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`
const MAP_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`

const galleryImages = [
  { id: 'lobby', src: '/images/snood/lobby.jpg' },
  { id: 'lobbyHall', src: '/images/snood/lobby-hall.jpg' },
  { id: 'reception', src: '/images/snood/reception.jpg' },
  { id: 'checkIn', src: '/images/snood/check-in.jpg' },
  { id: 'roomDouble', src: '/images/snood/room-double.jpg' },
  { id: 'roomDesk', src: '/images/snood/room-desk.jpg' },
  { id: 'roomMulti', src: '/images/snood/room-multi.jpg' },
  { id: 'bathroom', src: '/images/snood/bathroom.jpg' },
  { id: 'corridor', src: '/images/snood/corridor.jpg' },
  { id: 'corridorRooms', src: '/images/snood/corridor-rooms.jpg' },
  { id: 'restaurantSign', src: '/images/snood/restaurant-sign.jpg' },
  { id: 'restaurantEntrance', src: '/images/snood/restaurant-entrance.jpg' },
  { id: 'restaurantHall', src: '/images/snood/restaurant-hall.jpg' },
  { id: 'restaurantHall2', src: '/images/snood/restaurant-hall-2.jpg' },
  { id: 'buffet', src: '/images/snood/buffet.jpg' },
  { id: 'buffet2', src: '/images/snood/buffet-2.jpg' }
]

const languages = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'id', label: 'Bahasa Indonesia', dir: 'ltr' }
]

const currentLang = computed(() => {
    return languages.find(l => l.code === locale.value) || languages[0]
})

const changeLanguage = (code: string) => {
    const lang = languages.find(l => l.code === code)
    if (lang) {
        locale.value = code
        localStorage.setItem('locale', code)
        document.documentElement.dir = lang.dir
        document.documentElement.lang = code
    }
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
    document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : ''
}

// Gallery lightbox
const lightboxIndex = ref<number | null>(null)
const lightboxImage = computed(() => (lightboxIndex.value === null ? null : galleryImages[lightboxIndex.value]))

const openLightbox = (index: number) => {
    lightboxIndex.value = index
    document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
    lightboxIndex.value = null
    document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : ''
}

const stepLightbox = (step: number) => {
    if (lightboxIndex.value === null) return
    lightboxIndex.value = (lightboxIndex.value + step + galleryImages.length) % galleryImages.length
}

const onKeydown = (event: KeyboardEvent) => {
    if (lightboxIndex.value === null) return
    if (event.key === 'Escape') closeLightbox()
    if (event.key === 'ArrowRight') stepLightbox(document.documentElement.dir === 'rtl' ? -1 : 1)
    if (event.key === 'ArrowLeft') stepLightbox(document.documentElement.dir === 'rtl' ? 1 : -1)
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
  const savedLang = localStorage.getItem('locale')
  if (savedLang) {
      const langConfig = languages.find(l => l.code === savedLang)
      if (langConfig) {
          document.documentElement.dir = langConfig.dir
          document.documentElement.lang = savedLang
      }
  }
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="min-h-screen bg-[#FDFBF7] dark:bg-bg-primary text-bg-primary dark:text-text-primary font-sans transition-colors duration-300">
    <!-- Navigation -->
    <nav class="sticky top-0 z-50 bg-[#FDFBF7]/90 dark:bg-bg-primary/90 backdrop-blur-md border-b border-gray-200/50 dark:border-border transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <RouterLink to="/" class="flex items-center">
          <img v-if="isDark" src="/images/logo_net_white.png" alt="Nomadian Logo" class="h-32 w-auto" />
          <img v-else src="/images/logo_net_black.png" alt="Nomadian Logo" class="h-32 w-auto" />
        </RouterLink>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-6">
            <div class="flex items-center space-x-8 rtl:space-x-reverse text-sm font-medium text-gray-800 dark:text-gray-200">
                <RouterLink to="/" class="hover:text-blue-600 dark:hover:text-white transition-colors">{{ t('footer.links.home') }}</RouterLink>
                <RouterLink to="/philosophy" class="hover:text-blue-600 dark:hover:text-white transition-colors">{{ t('nav.philosophy') }}</RouterLink>
                <RouterLink to="/snood-ajyad" class="hover:text-blue-600 dark:hover:text-white transition-colors">{{ t('nav.hotel') }}</RouterLink>
                <RouterLink to="/about" class="hover:text-blue-600 dark:hover:text-white transition-colors">{{ t('nav.about') }}</RouterLink>
            </div>

            <div class="flex items-center gap-3 border-l pl-6 rtl:pl-0 rtl:border-l-0 rtl:border-r rtl:pr-6 border-gray-300 dark:border-gray-700">
                <div class="relative group">
                    <button class="flex items-center gap-1 text-sm font-medium hover:text-blue-600 dark:hover:text-white">
                        <span>{{ currentLang.code.toUpperCase() }}</span>
                        <span class="text-[10px]">▼</span>
                    </button>
                    <div class="absolute top-full right-0 rtl:right-auto rtl:left-0 mt-2 w-32 bg-white dark:bg-bg-card rounded-lg shadow-lg border border-gray-100 dark:border-border py-1 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all transform origin-top-right rtl:origin-top-left z-50">
                        <button
                            v-for="lang in languages"
                            :key="lang.code"
                            @click="changeLanguage(lang.code)"
                            class="w-full text-left rtl:text-right px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-bg-elevated transition-colors"
                            :class="{'font-bold text-blue-600': locale === lang.code}"
                        >
                            {{ lang.label }}
                        </button>
                    </div>
                </div>
                <button @click="toggleTheme" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                    <span v-if="isDark">☀️</span>
                    <span v-else>🌙</span>
                </button>
            </div>
        </div>

        <!-- Mobile Toggle -->
        <div class="flex items-center gap-4 md:hidden">
            <button @click="toggleTheme" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                <span v-if="isDark">☀️</span>
                <span v-else>🌙</span>
            </button>
            <button @click="toggleMobileMenu" class="p-2 -mr-2">
                <div class="w-6 h-5 flex flex-col justify-between">
                    <span class="w-full h-0.5 bg-current transform transition-transform" :class="{'rotate-45 translate-y-2': isMobileMenuOpen}"></span>
                    <span class="w-full h-0.5 bg-current opacity-100 transition-opacity" :class="{'opacity-0': isMobileMenuOpen}"></span>
                    <span class="w-full h-0.5 bg-current transform transition-transform" :class="{'-rotate-45 -translate-y-2.5': isMobileMenuOpen}"></span>
                </div>
            </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu Overlay -->
    <div v-if="isMobileMenuOpen" class="fixed inset-0 z-40 bg-[#FDFBF7] dark:bg-bg-primary pt-24 px-6 md:hidden">
        <div class="flex flex-col space-y-6 text-xl font-medium">
             <RouterLink to="/" @click="toggleMobileMenu" class="border-b border-gray-200 dark:border-gray-800 pb-4">{{ t('footer.links.home') }}</RouterLink>
             <RouterLink to="/philosophy" @click="toggleMobileMenu" class="border-b border-gray-200 dark:border-gray-800 pb-4">{{ t('nav.philosophy') }}</RouterLink>
             <RouterLink to="/snood-ajyad" @click="toggleMobileMenu" class="border-b border-gray-200 dark:border-gray-800 pb-4">{{ t('nav.hotel') }}</RouterLink>
             <RouterLink to="/about" @click="toggleMobileMenu" class="border-b border-gray-200 dark:border-gray-800 pb-4">{{ t('nav.about') }}</RouterLink>

             <div class="pt-4 flex gap-2 overflow-x-auto pb-2">
                 <button
                    v-for="lang in languages"
                    :key="lang.code"
                    @click="changeLanguage(lang.code)"
                    class="px-4 py-2 rounded-full border text-sm whitespace-nowrap"
                    :class="locale === lang.code ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black' : 'border-gray-300 dark:border-gray-700'"
                 >
                    {{ lang.label }}
                 </button>
             </div>
        </div>
    </div>

    <main>
      <!-- Hero -->
      <section class="px-6 pt-8 md:pt-12">
        <div class="max-w-7xl mx-auto relative rounded-3xl overflow-hidden min-h-[420px] md:min-h-[560px] flex items-end">
          <img src="/images/snood/lobby-hall.jpg" :alt="t('pages.snood.title')" class="absolute inset-0 w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10"></div>
          <div class="relative z-10 p-8 md:p-14 max-w-3xl text-white">
            <span class="inline-block rounded-full border border-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider mb-6">{{ t('pages.snood.badge') }}</span>
            <h1 class="text-4xl md:text-6xl font-serif font-medium leading-tight mb-4">{{ t('pages.snood.title') }}</h1>
            <p class="text-lg md:text-xl text-white/90 leading-relaxed">{{ t('pages.snood.subtitle') }}</p>
          </div>
        </div>
      </section>

      <!-- Overview + Facts -->
      <section class="py-16 md:py-24 px-6">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-start">
          <div class="lg:col-span-3">
            <h2 class="text-3xl md:text-4xl font-serif mb-8">{{ t('pages.snood.overviewTitle') }}</h2>
            <div class="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>{{ t('pages.snood.overview1') }}</p>
              <p>{{ t('pages.snood.overview2') }}</p>
            </div>
          </div>

          <div class="lg:col-span-2 bg-white dark:bg-bg-card rounded-2xl border border-gray-100 dark:border-border p-8">
            <h3 class="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-6">{{ t('pages.snood.factsTitle') }}</h3>
            <dl class="divide-y divide-gray-100 dark:divide-border">
              <div v-for="(fact, index) in (tm('pages.snood.facts') as Array<{label: string, value: string}>)" :key="index" class="flex items-baseline justify-between gap-6 py-4 first:pt-0 last:pb-0">
                <dt class="text-sm text-gray-600 dark:text-gray-400">{{ fact.label }}</dt>
                <dd class="font-serif text-xl text-end">{{ fact.value }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <!-- Highlights -->
      <section class="py-16 md:py-24 px-6 bg-[#F5F2EB] dark:bg-bg-secondary transition-colors duration-300">
        <div class="max-w-7xl mx-auto">
          <h2 class="text-3xl md:text-4xl font-serif mb-12 md:mb-16">{{ t('pages.snood.highlightsTitle') }}</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="(item, index) in (tm('pages.snood.highlights') as Array<{title: string, desc: string}>)" :key="index" class="p-8 bg-white dark:bg-bg-card rounded-2xl border border-gray-100 dark:border-border hover:shadow-lg transition-shadow duration-300">
              <div class="w-10 h-10 rounded-full border border-black dark:border-white flex items-center justify-center mb-6 text-sm">{{ index + 1 }}</div>
              <h3 class="font-bold text-lg mb-3">{{ item.title }}</h3>
              <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Rooms -->
      <section class="py-16 md:py-24 px-6">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div class="grid grid-cols-2 gap-4">
            <img src="/images/snood/room-double.jpg" :alt="t('pages.snood.gallery.roomDouble')" class="col-span-2 w-full h-64 md:h-72 object-cover rounded-2xl" loading="lazy" />
            <img src="/images/snood/room-multi.jpg" :alt="t('pages.snood.gallery.roomMulti')" class="w-full h-40 md:h-48 object-cover rounded-2xl" loading="lazy" />
            <img src="/images/snood/room-desk.jpg" :alt="t('pages.snood.gallery.roomDesk')" class="w-full h-40 md:h-48 object-cover rounded-2xl" loading="lazy" />
          </div>
          <div>
            <h2 class="text-3xl md:text-4xl font-serif mb-6">{{ t('pages.snood.roomsTitle') }}</h2>
            <p class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">{{ t('pages.snood.roomsDesc') }}</p>
          </div>
        </div>
      </section>

      <!-- Dining -->
      <section class="py-16 md:py-24 px-6 border-t border-gray-200 dark:border-border">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div class="order-2 md:order-1">
            <h2 class="text-3xl md:text-4xl font-serif mb-6">{{ t('pages.snood.diningTitle') }}</h2>
            <p class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">{{ t('pages.snood.diningDesc') }}</p>
          </div>
          <div class="order-1 md:order-2 grid grid-cols-2 gap-4">
            <img src="/images/snood/restaurant-hall.jpg" :alt="t('pages.snood.gallery.restaurantHall')" class="col-span-2 w-full h-64 md:h-72 object-cover rounded-2xl" loading="lazy" />
            <img src="/images/snood/buffet.jpg" :alt="t('pages.snood.gallery.buffet')" class="w-full h-40 md:h-48 object-cover rounded-2xl" loading="lazy" />
            <img src="/images/snood/restaurant-entrance.jpg" :alt="t('pages.snood.gallery.restaurantEntrance')" class="w-full h-40 md:h-48 object-cover rounded-2xl" loading="lazy" />
          </div>
        </div>
      </section>

      <!-- Location -->
      <section class="py-16 md:py-24 px-6 bg-[#F5F2EB] dark:bg-bg-secondary transition-colors duration-300">
        <div class="max-w-7xl mx-auto">
          <h2 class="text-3xl md:text-4xl font-serif mb-12">{{ t('pages.snood.locationTitle') }}</h2>
          <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            <div class="lg:col-span-2 bg-white dark:bg-bg-card rounded-2xl border border-gray-100 dark:border-border p-8 flex flex-col">
              <div class="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">{{ t('pages.snood.addressLabel') }}</div>
              <p class="text-2xl font-serif leading-snug mb-2">{{ t('pages.snood.title') }}</p>
              <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">{{ t('pages.snood.address') }}</p>
              <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">{{ t('pages.snood.locationDesc') }}</p>
              <a
                :href="MAP_LINK_URL"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-auto inline-flex items-center justify-center rounded-full bg-bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black/90 dark:bg-white dark:text-bg-primary dark:hover:bg-gray-200"
              >
                {{ t('pages.snood.mapCta') }}
              </a>
            </div>
            <div class="lg:col-span-3 rounded-2xl overflow-hidden border border-gray-200 dark:border-border min-h-[320px] md:min-h-[420px] bg-gray-100 dark:bg-bg-card">
              <iframe
                :src="MAP_EMBED_URL"
                :title="t('pages.snood.locationTitle')"
                class="w-full h-full min-h-[320px] md:min-h-[420px] border-0"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <!-- Gallery -->
      <section class="py-16 md:py-24 px-6">
        <div class="max-w-7xl mx-auto">
          <h2 class="text-3xl md:text-4xl font-serif mb-12">{{ t('pages.snood.galleryTitle') }}</h2>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            <button
              v-for="(image, index) in galleryImages"
              :key="image.id"
              type="button"
              @click="openLightbox(index)"
              class="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200 dark:bg-bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-bg-primary dark:focus-visible:ring-white"
            >
              <img :src="image.src" :alt="t(`pages.snood.gallery.${image.id}`)" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
            </button>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="px-6 pb-16 md:pb-24">
        <div class="max-w-7xl mx-auto bg-bg-primary text-white rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 dark:bg-bg-card dark:border dark:border-border">
          <div class="max-w-2xl">
            <h2 class="text-3xl font-serif mb-4">{{ t('pages.snood.ctaTitle') }}</h2>
            <p class="text-white/80 leading-relaxed">{{ t('pages.snood.ctaDesc') }}</p>
          </div>
          <RouterLink to="/about" class="inline-block flex-shrink-0 bg-white text-bg-primary px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors">
            {{ t('pages.snood.ctaButton') }}
          </RouterLink>
        </div>
      </section>
    </main>

    <!-- Lightbox -->
    <div
      v-if="lightboxImage"
      class="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
      role="dialog"
      aria-modal="true"
      @click.self="closeLightbox"
    >
      <button type="button" @click="closeLightbox" class="absolute top-4 right-4 rtl:right-auto rtl:left-4 rounded-full bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20 transition-colors">
        {{ t('pages.snood.close') }} ✕
      </button>
      <button type="button" @click="stepLightbox(-1)" class="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 w-12 h-12 text-2xl text-white hover:bg-white/20 transition-colors" aria-label="Previous">‹</button>
      <figure class="max-w-5xl w-full">
        <img :src="lightboxImage.src" :alt="t(`pages.snood.gallery.${lightboxImage.id}`)" class="w-full max-h-[80vh] object-contain rounded-lg" />
        <figcaption class="mt-4 text-center text-white">{{ t(`pages.snood.gallery.${lightboxImage.id}`) }}</figcaption>
      </figure>
      <button type="button" @click="stepLightbox(1)" class="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 w-12 h-12 text-2xl text-white hover:bg-white/20 transition-colors" aria-label="Next">›</button>
    </div>

    <!-- Footer -->
    <footer class="bg-bg-primary text-white py-20 px-6 dark:bg-black dark:border-t dark:border-border">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-start mb-16 gap-12">
             <div class="font-bold text-2xl">Nomadian Elite</div>
             <div class="grid grid-cols-2 gap-16">
                 <div>
                     <h4 class="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">{{ t('footer.navTitle') }}</h4>
                     <div class="flex flex-col gap-3 text-sm text-gray-400">
                         <RouterLink to="/" class="hover:text-white transition-colors">{{ t('footer.links.home') }}</RouterLink>
                         <RouterLink to="/philosophy" class="hover:text-white transition-colors">{{ t('nav.philosophy') }}</RouterLink>
                         <RouterLink to="/snood-ajyad" class="hover:text-white transition-colors">{{ t('nav.hotel') }}</RouterLink>
                         <RouterLink to="/about" class="hover:text-white transition-colors">{{ t('footer.links.about') }}</RouterLink>
                     </div>
                 </div>
                 <div>
                     <h4 class="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">{{ t('footer.legalTitle') }}</h4>
                     <div class="flex flex-col gap-3 text-sm text-gray-400">
                         <a href="#" class="hover:text-white transition-colors">{{ t('footer.links.privacy') }}</a>
                         <a href="#" class="hover:text-white transition-colors">{{ t('footer.links.terms') }}</a>
                     </div>
                 </div>
             </div>
        </div>

        <div class="border-t border-gray-800 pt-12 text-xs text-gray-500 leading-relaxed text-justify">
            <p class="mb-4">
               {{ t('footer.disclaimer1') }}
            </p>
            <p>
               {{ t('footer.disclaimer2') }}
            </p>
             <div class="mt-8 flex justify-between items-center">
                <span>{{ t('footer.copyright') }}</span>
                <div class="flex gap-4">
                    <span>Twitter</span>
                    <span>LinkedIn</span>
                </div>
             </div>
        </div>
      </div>
    </footer>
  </div>
</template>
