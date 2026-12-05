const { createApp, ref } = Vue;

createApp({
  setup() {
    const currentYear = new Date().getFullYear()

    // mobile menu
    const menuOpen = ref(false)

    // dark / light mode
    const isDark = ref(true)
    const savedTheme = localStorage.getItem('theme')
    isDark.value = savedTheme ? savedTheme === 'dark' : true
    document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')

    function toggleTheme() {
      isDark.value = !isDark.value
      document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
      localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
    }

    const profile = ref({
      name: 'John Russell',
      role: 'Technical Support· Software & IT Enthusiast · Developer & Problem Solver',
      pitch: 'I\'m a BSIT student who enjoys learning how code, operating systems, and PC hardware fit together. Outside of schoolwork, I spend my free time troubleshooting PCs, gaming, and messing around with stuff. I\'m always looking for ways to improve my skills and contribute to projects that make a difference.',
      
    })

    const navLinks = ref([
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Projects', href: '#projects' },
      { label: 'Skills', href: '#skills' },
      { label: 'Hobbies', href: 'hobbies.html' },
      { label: 'Contact', href: '#contact' }
    ])

    const aboutParagraphs = ref([
      "My name is John Russell Marcelino and I’m currently studying BSIT (Information Technology) at Cavite State University-Silang Campus. Whilst I am interested in Information Technology, my main concern is functionality. For me, this may involve coding using languages such as Java, C++ and C# as well as SQL; systems administration and/or troubleshooting of computers and operating systems. I would be happy working within an entry level role such as IT Support, Technical Assistant or Junior Technologist so that I could solve problems and continue to develop good foundations.",
      'I prefer clean, stripped-down solutions that get the job done without extra bloat... from keeping code minimal and readable to tracking down boot loops, BIOS settings, and drive problems until a machine runs right. Outside of tech work, I mess around with creative edits and spend offline time with family and friends.'
    ])

    const projects = ref([
      {
        id: 1,
        title: 'Tekken 6 Modding Project',
        description: 'Here is preview of my Tekken 6 modding project. I have created a custom character costume and stages and implemented coding for the character. The project showcases my skills in texture editing game development.',
        tags: ['Modding', 'Editing', 'PPSSPP'],
        image: 'https://i.ytimg.com/vi/FSVOOS34CbM/hq720.jpg?sqp=-oaymwFBCNAFEJQDSFryq4qpAzMIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB8AEB-AH-CIAC0AWKAgwIABABGH8gLCgXMA8=&rs=AOn4CLAjmfxvGMuk_O2w6TSePDBzzkI6lw', 
        codeUrl: 'https://www.youtube.com/@nxttgm8879',
        demoUrl: ''
      },
      {
        id: 2,
        title: 'SLOTMACHINE-IN-JAVA-SWING',
        description: 'An interactive desktop slot machine simulation featuring a graphical user interface developed using Java Swing.',
        tags: ['Java', 'Swing'],
        image: '',
        codeUrl: 'https://github.com/nee0nn/SLOTMACHINE-IN-JAVA-SWING',
        demoUrl: ''
      },
      {
        id: 3,
        title: 'Mines (inspired by Rainbet) in C# (Windows Forms)',
        description: 'Gambling game simulation inspired by Rainbet, developed using C# and Windows Forms.',
        tags: ['C#', 'Windows Forms'],
        image: '',
        codeUrl: 'https://github.com/nee0nn/Mines-inspired-by-Rainbet-in-C-Windows-Forms-',
        demoUrl: ''
      }
    ])

    const skillGroups = ref([
      {
        category: 'Languages',
        items: ['Java', 'C++, C#', 'VB.NET / .NET']
      },
      {
        category: 'Frameworks & Libraries',
        items: ['.NET / Windows Forms', 'Java Swing']
      },
      {
        category: 'Tools & Platforms',
        items: ['Git & GitHub', 'GitHub Desktop', 'Visual Studio', 'Git Bash']
      },   
      {
        category: 'Core & Technical Skills',
        items: ['PC Hardware & Troubleshooting', 'Windows & Linux/ChromeOS']
      }
    ])

    const contactLinks = ref([
      { label: 'Send Email', url: 'mailto:jrussel111106@gmail.com', external: false },
      { label: 'GitHub', url: 'https://github.com/nee0nn', external: true },
      { label: 'Discord', url: 'https://discord.com/users/724531076147576932', external: true }
    ])

    // ===== CONTACT FORM LOGIC =====
    const form = ref({ name: '', email: '', message: '' })
    const submitStatus = ref('')

    const sendMessage = async () => {
      submitStatus.value = 'sending';
      
      try {
        const response = await fetch("https://formsubmit.co/ajax/jrussel111106@gmail.com", {
          method: "POST",
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            Name: form.value.name,
            Email: form.value.email,
            Message: form.value.message,
            _subject: "New message from your Portfolio!"
          })
        });
        
        if (response.ok) {
          submitStatus.value = 'success';
          form.value = { name: '', email: '', message: '' }
          
          setTimeout(() => {
            submitStatus.value = '';
          }, 4000);
        } else {
          submitStatus.value = 'error';
        }
      } catch (error) {
        submitStatus.value = 'error';
      }
    }
    // MUST RETURN ALL VARIABLES USED IN HTML
    return {
      currentYear,
      menuOpen,
      isDark,
      toggleTheme,
      profile,
      navLinks,
      aboutParagraphs,
      projects,
      skillGroups,
      contactLinks,
      form,
      submitStatus,
      sendMessage
    }
  }
}).mount('#app')