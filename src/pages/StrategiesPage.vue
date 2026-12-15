<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'

const { t, locale } = useI18n()
const isDark = ref(false)
const isMobileMenuOpen = ref(false)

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
                <RouterLink to="/strategies" class="hover:text-blue-600 dark:hover:text-white transition-colors">{{ t('nav.strategies') }}</RouterLink>
                <RouterLink to="/philosophy" class="hover:text-blue-600 dark:hover:text-white transition-colors">{{ t('nav.philosophy') }}</RouterLink>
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
             <RouterLink to="/strategies" @click="toggleMobileMenu" class="border-b border-gray-200 dark:border-gray-800 pb-4">{{ t('nav.strategies') }}</RouterLink>
             <RouterLink to="/philosophy" @click="toggleMobileMenu" class="border-b border-gray-200 dark:border-gray-800 pb-4">{{ t('nav.philosophy') }}</RouterLink>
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

    <main class="py-20 px-6 max-w-4xl mx-auto">
      <h1 class="text-5xl font-serif font-medium mb-8">{{ t('pages.strategies.title') }}</h1>
      <p class="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
        {{ t('pages.strategies.intro') }}
      </p>
      
      <div class="bg-white dark:bg-bg-card p-8 rounded-2xl border border-gray-200 dark:border-border">
        <h2 class="text-2xl font-serif mb-4">{{ t('pages.strategies.comingSoonTitle') }}</h2>
        <p class="text-gray-600 dark:text-gray-400">
          {{ t('pages.strategies.comingSoonDesc') }}
        </p>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-bg-primary text-white py-20 px-6 dark:bg-black dark:border-t dark:border-border">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
             <div class="font-bold text-2xl mb-8 md:mb-0">Nomadian</div>
             <div class="flex flex-wrap gap-8 text-sm text-gray-400">
                <RouterLink to="/" class="hover:text-white transition-colors">{{ t('footer.links.home') }}</RouterLink>
                <RouterLink to="/about" class="hover:text-white transition-colors">{{ t('footer.links.about') }}</RouterLink>
                <a href="#" class="hover:text-white transition-colors">{{ t('footer.links.privacy') }}</a>
                <a href="#" class="hover:text-white transition-colors">{{ t('footer.links.terms') }}</a>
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
