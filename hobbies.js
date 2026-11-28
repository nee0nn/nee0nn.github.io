const { createApp, ref } = Vue;

createApp({
  setup() {
    const currentYear = new Date().getFullYear()
    const menuOpen = ref(false)
    
    // Dark / Light Mode
    const isDark = ref(document.documentElement.getAttribute('data-theme') === 'dark')

    function toggleTheme() {
      isDark.value = !isDark.value
      document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
      localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
    }

    const profile = ref({
      name: 'John Russell'
    })

    // Point links back to index.html
    const navLinks = ref([
      { label: 'Home', href: 'index.html' },
      { label: 'Projects', href: 'index.html#projects' },
      { label: 'Skills', href: 'index.html#skills' },
      { label: 'Hobbies', href: 'hobbies.html' },
      { label: 'Contact', href: 'index.html#contact' }
    ])

    return {
      currentYear,
      menuOpen,
      isDark,
      toggleTheme,
      profile,
      navLinks
    }
  }
}).mount('#app')