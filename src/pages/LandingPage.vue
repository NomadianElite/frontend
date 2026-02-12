<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { supabase } from '@/lib/supabase'

const { t, tm, locale } = useI18n()
const email = ref('')
const loading = ref(false)
const joined = ref(false)
const isDark = ref(false)
const isMobileMenuOpen = ref(false)
const showSurveyModal = ref(false)

const SURVEY_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfWmMgTjkvRCnRp7X_NARUEjRtyJcXMVODBBlX8X8wUoPORrg/viewform?usp=header'

const languages = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'id', label: 'Bahasa Indonesia', dir: 'ltr' }
]

const currentLang = computed(() => {
    return languages.find(l => l.code === locale.value) || languages[0]
})

const showLanguageModal = ref(false)

// Language Management
const changeLanguage = (code: string) => {
    const lang = languages.find(l => l.code === code)
    if (lang) {
        locale.value = code
        localStorage.setItem('locale', code)
        document.documentElement.dir = lang.dir
        document.documentElement.lang = code
        showLanguageModal.value = false
        document.body.style.overflow = ''
    }
}

// Theme Management
const toggleTheme = () => {
  isDark.value = !isDark.value
  updateThemeClass()
}

const updateThemeClass = () => {
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

// Mobile Menu
const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
    if (isMobileMenuOpen.value) {
        document.body.style.overflow = 'hidden'
    } else {
        document.body.style.overflow = ''
    }
}

// Early Access
const errorMessage = ref('')

const handleJoin = async () => {
  if (!email.value) return
  
  loading.value = true
  errorMessage.value = ''
  
  const userEmail = email.value // Store before clearing
  
  try {
    // Insert email into early_access table
    const { error } = await supabase
      .from('early_access')
      .insert({ email: userEmail })
    
    if (error) {
      if (error.code === '23505') {
        // Duplicate email - still show success + survey to user
        joined.value = true
        showSurveyModal.value = true
      } else {
        throw error
      }
    } else {
      joined.value = true
      showSurveyModal.value = true
    }
    
    email.value = ''
  } catch (err: any) {
    console.error('Early access error:', err)
    errorMessage.value = 'Something went wrong. Please try again.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  // Theme init
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    isDark.value = true
  }
  updateThemeClass()

  // Locale init
  const savedLang = localStorage.getItem('locale')
  if (!savedLang) {
      showLanguageModal.value = true
      document.body.style.overflow = 'hidden'
  } else {
      const langConfig = languages.find(l => l.code === savedLang)
      if (langConfig) {
          document.documentElement.dir = langConfig.dir
          document.documentElement.lang = savedLang
      }
  }
})
</script>

<template>
  <div class="min-h-screen bg-[#FDFBF7] dark:bg-bg-primary text-bg-primary dark:text-text-primary font-sans selection:bg-orange-200 transition-colors duration-300">
    <!-- Language Selection Modal -->
    <div v-if="showLanguageModal" class="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div class="bg-white dark:bg-bg-card max-w-md w-full rounded-2xl p-8 shadow-2xl text-center transform scale-100 transition-all">
            <h2 class="text-2xl font-serif font-bold mb-2 text-bg-primary dark:text-white">Welcome / أهلاً بك / Selamat Datang</h2>
            <p class="text-gray-500 dark:text-gray-400 mb-8">Please select your preferred language<br>الرجاء اختيار لغتك المفضلة<br>Silakan pilih bahasa pilihan Anda</p>
            
            <div class="flex flex-col gap-3">
                <button 
                    v-for="lang in languages" 
                    :key="lang.code"
                    @click="changeLanguage(lang.code)"
                    class="w-full py-4 px-6 rounded-xl border border-gray-200 dark:border-border hover:border-black dark:hover:border-white hover:bg-gray-50 dark:hover:bg-bg-elevated transition-all flex items-center justify-between group"
                >
                    <span class="font-medium text-lg">{{ lang.label }}</span>
                    <span class="text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors">→</span>
                </button>
            </div>
        </div>
    </div>
    <!-- Navigation -->
    <nav class="sticky top-0 z-50 bg-[#FDFBF7]/90 dark:bg-bg-primary/90 backdrop-blur-md border-b border-gray-200/50 dark:border-border transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <!-- Logo Switching -->
          <img v-if="isDark" src="/images/logo_net_white.png" alt="Nomadian Logo" class="h-32 w-auto" />
          <img v-else src="/images/logo_net_black.png" alt="Nomadian Logo" class="h-32 w-auto" />
          <span class="font-bold text-xl tracking-tight hidden">Nomadian</span>
        </div>
        
        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-6">
            <div class="flex items-center space-x-8 rtl:space-x-reverse text-sm font-medium text-gray-800 dark:text-gray-200">
                <RouterLink to="/" class="hover:text-blue-600 dark:hover:text-white transition-colors">{{ t('footer.links.home') }}</RouterLink>
                <RouterLink to="/strategies" class="hover:text-blue-600 dark:hover:text-white transition-colors">{{ t('nav.strategies') }}</RouterLink>
                <RouterLink to="/philosophy" class="hover:text-blue-600 dark:hover:text-white transition-colors">{{ t('nav.philosophy') }}</RouterLink>
                <RouterLink to="/about" class="hover:text-blue-600 dark:hover:text-white transition-colors">{{ t('nav.about') }}</RouterLink>
            </div>
            
            <div class="flex items-center gap-3 border-l pl-6 rtl:pl-0 rtl:border-l-0 rtl:border-r rtl:pr-6 border-gray-300 dark:border-gray-700">
                 <!-- Language Switcher -->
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

                 <!-- Theme Toggle -->
                <button @click="toggleTheme" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                    <span v-if="isDark">☀️</span>
                    <span v-else>🌙</span>
                </button>
            </div>
        </div>

        <!-- Mobile Toggle -->
        <div class="flex items-center gap-4 md:hidden">
             <!-- Theme Toggle Mobile -->
            <button @click="toggleTheme" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                <span v-if="isDark">☀️</span>
                <span v-else>🌙</span>
            </button>

             <!-- Hamburger -->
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
             
             <!-- Mobile Config -->
             <div class="pt-4 flex flex-col gap-4">
                 <div class="flex gap-2 overflow-x-auto pb-2">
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
    </div>

    <main>
      <!-- Hero Section -->
      <section id="waitlist" class="pt-12 md:pt-20 pb-20 md:pb-32 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center scroll-mt-24">
        <div class="order-2 md:order-1">
          <h1 class="text-4xl md:text-5xl lg:text-7xl font-serif font-medium leading-[1.1] mb-8 text-bg-primary dark:text-white">
            {{ t('hero.title') }}
          </h1>
          
          <div class="mb-12">
             <div v-if="!joined" class="max-w-md relative">
                <form @submit.prevent="handleJoin" class="flex flex-col sm:flex-row gap-3">
                    <input 
                    v-model="email"
                    type="email" 
                    :placeholder="t('hero.emailPlaceholder')" 
                    class="flex-1 bg-white dark:bg-bg-card border border-gray-300 dark:border-border rounded-lg px-4 py-3 focus:outline-none focus:border-black dark:focus:border-blue-500 transition-colors text-bg-primary dark:text-white"
                    required
                    >
                    <button 
                    type="submit"
                    :disabled="loading"
                    class="bg-bg-primary dark:bg-white text-white dark:text-bg-primary px-6 py-3 rounded-lg font-medium hover:bg-black/90 dark:hover:bg-gray-200 transition-colors disabled:opacity-70 whitespace-nowrap"
                    >
                    {{ loading ? '...' : t('hero.joinWaitlist') }}
                    </button>
                </form>
             </div>
             <div v-else class="text-green-600 dark:text-green-400 font-medium py-3">
                {{ t('hero.joinedMessage') }}
             </div>
          </div>

           <div class="flex items-center space-x-8 rtl:space-x-reverse text-sm font-medium border-t border-gray-200 dark:border-border pt-8 text-bg-primary dark:text-white">
             <div>
                <div class="text-2xl font-serif mb-1">$50</div>
                <div class="text-gray-500 dark:text-gray-400">{{ t('hero.yield') }}</div>
             </div>
              <div>
                <div class="text-2xl font-serif mb-1">100%</div>
                <div class="text-gray-500 dark:text-gray-400">{{ t('hero.managed') }}</div>
             </div>
           </div>
        </div>
        
        <div class="relative order-1 md:order-2">
          <!-- Hero Image -->
          <div class="aspect-square bg-gray-100 dark:bg-bg-card rounded-2xl overflow-hidden relative border border-gray-200 dark:border-border shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
             <div class="absolute inset-0 bg-[url('/images/hotel.jpg')] bg-cover bg-center"></div>
          </div>
        </div>
      </section>

      <!-- Services List Section -->
      <section class="py-20 md:py-24 px-6 border-t border-gray-200 dark:border-border">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
            <div>
                 <h2 class="text-3xl md:text-4xl lg:text-5xl font-serif leading-tight mb-8 text-bg-primary dark:text-white">
                    {{ t('services.title') }}
                </h2>
            </div>
            <div class="space-y-8">
                <div v-for="(item, index) in (tm('services.items') as Array<{title: string, desc: string}>)" :key="index" class="flex items-start gap-4">
                    <div class="w-6 h-6 rounded-full border border-black dark:border-white flex items-center justify-center mt-1 flex-shrink-0 text-bg-primary dark:text-white">
                        <span class="text-xs">{{ index + 1 }}</span>
                    </div>
                    <div>
                        <h3 class="font-bold mb-2 text-bg-primary dark:text-white">{{ item.title }}</h3>
                        <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ item.desc }}</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <!-- Black Banner Section -->
      <section class="bg-bg-primary text-white py-20 px-6 dark:bg-bg-card dark:border-y dark:border-border">
         <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
            <div>
                <h2 class="text-3xl font-serif mb-4 whitespace-pre-line">{{ t('awards.title') }}</h2>
                <p class="text-gray-400">{{ t('awards.subtitle') }}</p>
                <button class="mt-8 bg-white text-bg-primary px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors">
                    {{ t('awards.cta') }}
                </button>
            </div>
            
            <div class="mt-5 ">
                <img src="/images/saudi-vision.png" alt="Saudi Vision 2030" class="h-48 w-auto" />
            </div>
         </div>
      </section>

      <!-- Fee Comparison Section -->
      <section class="py-20 md:py-24 px-6 bg-[#F5F2EB] dark:bg-bg-secondary transition-colors duration-300">
         <div class="max-w-7xl mx-auto">
            <h2 class="text-3xl md:text-4xl font-serif mb-16 max-w-xl text-bg-primary dark:text-white">{{ t('fees.title') }}</h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <!-- Nomadian Card -->
                <div class="bg-bg-primary dark:bg-bg-card text-white p-8 md:p-10 rounded-2xl relative overflow-hidden border border-transparent dark:border-border shadow-xl">
                    <div class="relative z-10">
                        <div class="text-lg font-bold tracking-wide uppercase text-gray-400 mb-2">{{ t('fees.nomadian.title') }}</div>
                        <div class="text-5xl font-serif text-white mb-8">10% APY</div>
                        <ul class="space-y-4 text-gray-300 mb-10">
                            <li v-for="feat in (tm('fees.nomadian.features') as string[])" :key="feat" class="flex items-center gap-3">✓ {{ feat }}</li>
                        </ul>
                        <a href="#waitlist" class="block w-full bg-white text-bg-primary py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors text-center">{{ t('fees.nomadian.cta') }}</a>
                    </div>
                </div>

                <!-- Traditional Card -->
                <div class="bg-white dark:bg-bg-primary p-8 md:p-10 rounded-2xl border border-gray-200 dark:border-border shadow-sm">
                     <div class="text-sm font-medium tracking-wide uppercase text-gray-400 mb-2">{{ t('fees.traditional.title') }}</div>
                        <div class="text-5xl font-serif mb-8 text-gray-300 dark:text-gray-600">High</div>
                        <div class="text-2xl font-serif mb-6 line-through text-gray-300 dark:text-gray-600">$100,000+</div>
                        <ul class="space-y-4 text-gray-500 dark:text-gray-400 mb-10">
                             <li v-for="feat in (tm('fees.traditional.features') as string[])" :key="feat" class="flex items-center gap-3">{{ feat }}</li>
                        </ul>

                </div>
            </div>
         </div>
      </section>

      <!-- RSU Case Study Section -->
      <section class="py-20 md:py-24 px-6 border-t border-gray-200 dark:border-border dark:bg-bg-primary">
        <div class="max-w-7xl mx-auto">
             <div class="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
                <h2 class="text-3xl font-serif max-w-2xl text-bg-primary dark:text-white">{{ t('caseStudy.title') }}</h2>
                <div class="text-xl md:text-2xl font-serif text-gray-300 dark:text-gray-700">{{ t('caseStudy.label') }}</div>
             </div>
             
             <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <!-- Challenge -->
                <div class="bg-white dark:bg-bg-card p-6 rounded-xl border border-gray-100 dark:border-border shadow-sm">
                    <div class="bg-orange-50 dark:bg-orange-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-2xl">🔒</div>
                    <h3 class="font-bold mb-2 text-bg-primary dark:text-white">{{ t('caseStudy.challenge.title') }}</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400">{{ t('caseStudy.challenge.desc') }}</p>
                </div>
                <!-- Solution -->
                 <div class="bg-white dark:bg-bg-card p-6 rounded-xl border border-gray-100 dark:border-border shadow-sm">
                    <div class="bg-blue-50 dark:bg-blue-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-2xl">⚡</div>
                    <h3 class="font-bold mb-2 text-bg-primary dark:text-white">{{ t('caseStudy.solution.title') }}</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400">{{ t('caseStudy.solution.desc') }}</p>
                </div>
                <!-- Outcome -->
                 <div class="bg-white dark:bg-bg-card p-6 rounded-xl border border-gray-100 dark:border-border shadow-sm">
                    <div class="bg-green-50 dark:bg-green-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-2xl">📈</div>
                    <h3 class="font-bold mb-2 text-bg-primary dark:text-white">{{ t('caseStudy.outcome.title') }}</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400">{{ t('caseStudy.outcome.desc') }}</p>
                </div>
             </div>
        </div>
      </section>

      <!-- Team & App Section (hidden for now)
      <section class="py-20 md:py-24 px-6 bg-[#F5F2EB] dark:bg-bg-secondary transition-colors duration-300">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                 <h2 class="text-3xl font-serif mb-8 text-bg-primary dark:text-white whitespace-pre-line">{{ t('team.experts') }}</h2>
                 <div class="aspect-[4/3] bg-gray-200 dark:bg-bg-card rounded-2xl bg-[url('https://placehold.co/800x600/e5e7eb/a3a3a3?text=Team+Photo')] bg-cover bg-center"></div>
            </div>
             <div>
                 <h2 class="text-3xl font-serif mb-8 text-bg-primary dark:text-white whitespace-pre-line">{{ t('team.app') }}</h2>
                 <div class="aspect-[4/3] bg-gray-200 dark:bg-bg-card rounded-2xl bg-[url('https://placehold.co/800x600/f3f4f6/d1d5db?text=App+Screens')] bg-cover bg-center"></div>
            </div>
        </div>
      </section>
      -->

      <!-- Philosophy Section -->
      <section class="py-20 md:py-24 px-6 max-w-7xl mx-auto dark:text-white">
        <h2 class="text-3xl font-serif mb-16">{{ t('philosophy.title') }}</h2>
         <div class="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div class="group cursor-pointer">
                <div class="h-40 bg-gray-50 dark:bg-bg-card rounded-xl mb-6 flex items-center justify-center group-hover:bg-gray-100 dark:group-hover:bg-bg-elevated transition-colors">
                    <div class="text-5xl grayscale opacity-50">🕌</div>
                </div>
                <h3 class="font-bold text-lg mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{{ t('philosophy.faith.title') }}</h3>
                <p class="text-gray-600 dark:text-gray-400 text-sm">{{ t('philosophy.faith.desc') }}</p>
            </div>
             <div class="group cursor-pointer">
                <div class="h-40 bg-gray-50 dark:bg-bg-card rounded-xl mb-6 flex items-center justify-center group-hover:bg-gray-100 dark:group-hover:bg-bg-elevated transition-colors">
                     <div class="text-5xl grayscale opacity-50">🛡️</div>
                </div>
                <h3 class="font-bold text-lg mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{{ t('philosophy.asset.title') }}</h3>
                <p class="text-gray-600 dark:text-gray-400 text-sm">{{ t('philosophy.asset.desc') }}</p>
            </div>
             <div class="group cursor-pointer">
                <div class="h-40 bg-gray-50 dark:bg-bg-card rounded-xl mb-6 flex items-center justify-center group-hover:bg-gray-100 dark:group-hover:bg-bg-elevated transition-colors">
                     <div class="text-5xl grayscale opacity-50">🌐</div>
                </div>
                <h3 class="font-bold text-lg mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{{ t('philosophy.accessible.title') }}</h3>
                <p class="text-gray-600 dark:text-gray-400 text-sm">{{ t('philosophy.accessible.desc') }}</p>
            </div>
         </div>
      </section>

    </main>

    <!-- Footer -->
    <footer class="bg-bg-primary text-white py-20 px-6 dark:bg-black dark:border-t dark:border-border">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
             <div class="font-bold text-2xl mb-8 md:mb-0">Nomadian</div>
             <div class="flex flex-wrap gap-8 text-sm text-gray-400">
                <a href="#" class="hover:text-white transition-colors">{{ t('footer.links.home') }}</a>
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

    <!-- Survey Modal -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="showSurveyModal" class="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="showSurveyModal = false"></div>
          <div class="relative bg-white dark:bg-bg-card rounded-2xl p-8 max-w-md w-full shadow-2xl border border-gray-200 dark:border-border">
            <button @click="showSurveyModal = false" class="absolute top-4 right-4 rtl:right-auto rtl:left-4 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
            
            <div class="text-center">
              <div class="text-4xl mb-4">🎉</div>
              <h3 class="text-xl font-bold text-bg-primary dark:text-white mb-2">You're In!</h3>
              <p class="text-gray-600 dark:text-gray-400 mb-6">Thank you for joining our early access list. Help us build the perfect platform for you by completing a quick survey.</p>
              <a 
                :href="SURVEY_URL" 
                target="_blank" 
                rel="noopener noreferrer"
                class="block w-full bg-bg-primary dark:bg-white text-white dark:text-bg-primary py-3 rounded-lg font-medium hover:bg-black/90 dark:hover:bg-gray-200 transition-colors text-center mb-3"
              >
                Take the Survey →
              </a>
              <button @click="showSurveyModal = false" class="text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                Maybe later
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
</template>
