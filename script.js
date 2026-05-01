// ===== 言語切り替え =====
let currentLang = 'jp'

function toggleLang() {
  currentLang = currentLang === 'jp' ? 'en' : 'jp'
  const btn = document.getElementById('lang-toggle')
  btn.textContent = currentLang === 'jp' ? 'EN' : 'JP'

  document.querySelectorAll('[data-jp]').forEach(el => {
    const text = el.getAttribute(`data-${currentLang}`)
    if (text) el.innerHTML = text
  })
}

// ===== スクロールアニメーション =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      observer.unobserve(entry.target)
    }
  })
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
})

document.querySelectorAll('.reveal, .reveal-text, .fullbleed-text').forEach(el => {
  observer.observe(el)
})

// ===== ナビ スクロール時の背景 =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav')
  if (window.scrollY > 60) {
    nav.style.borderBottomColor = 'rgba(0,0,0,0.08)'
  } else {
    nav.style.borderBottomColor = 'rgba(0,0,0,0.04)'
  }
})

// ===== スムーススクロール =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault()
    const target = document.querySelector(a.getAttribute('href'))
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
})
