document.addEventListener('DOMContentLoaded', () => {
  const planWrap = document.querySelector('.plan-wrap')
  const overlay = document.createElement('div')
  overlay.className = 'overlay'
  planWrap.appendChild(overlay)

  const switches = document.querySelectorAll('.switch-trigger')
  switches.forEach((switchEl) => {
    switchEl.addEventListener('mouseenter', () => {
      const lightId = switchEl.dataset.controls
      const light = document.getElementById(lightId)

      if (light) {
        const planRect = planWrap.getBoundingClientRect()
        const lightRect = light.getBoundingClientRect()

        const x = lightRect.left + lightRect.width / 2 - planRect.left
        const y = lightRect.top + lightRect.height / 2 - planRect.top

        overlay.style.setProperty('--x', `${x}px`)
        overlay.style.setProperty('--y', `${y}px`)
        requestAnimationFrame(() => overlay.classList.add('active'))
      }
    })

    switchEl.addEventListener('mouseleave', () => {
      overlay.classList.remove('active')
    })
  })

  const mcbToggles = document.querySelectorAll('.mcb-toggle')

  mcbToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const mcbs = toggle.querySelectorAll('.mcb')
      mcbs.forEach((mcb) => mcb.classList.toggle('active'))

      const mcbId = toggle.id

      // Special behavior for mcb1 and mcb2
      if (mcbId === 'mcb1' || mcbId === 'mcb2') {
        const mcb1Active = document
          .querySelector('#mcb1 .mcb[href$="OnSymbol"]')
          .classList.contains('active')
        const mcb2Active = document
          .querySelector('#mcb2 .mcb[href$="OnSymbol"]')
          .classList.contains('active')

        const allOverlays = document.querySelectorAll('.element-overlay')

        // Only remove general-inactive if BOTH are active
        if (mcb1Active && mcb2Active) {
          allOverlays.forEach((overlay) =>
            overlay.classList.remove('general-inactive')
          )
        } else {
          allOverlays.forEach((overlay) =>
            overlay.classList.add('general-inactive')
          )
        }

        return // Skip the normal behavior
      }

      // Default behavior for other MCBs
      const linkedCircuits = document.querySelectorAll(
        `.element-overlay[data-mcb~="${mcbId}"]`
      )
      linkedCircuits.forEach((overlay) => {
        if (toggle.querySelector('.mcb.active').href.baseVal.includes('Off')) {
          overlay.classList.add('inactive')
        } else {
          overlay.classList.remove('inactive')
        }
      })
    })
  })

  const panelSymbol = document.querySelector('use[href="#panelSymbol"]')
  const panelOverlay = document.getElementById('panelOverlay')
  panelSymbol.addEventListener('mouseenter', () => {
    panelOverlay.style.display = 'flex'
  })
  panelSymbol.addEventListener('mouseleave', () => {
    panelOverlay.style.display = 'none'
  })
})
