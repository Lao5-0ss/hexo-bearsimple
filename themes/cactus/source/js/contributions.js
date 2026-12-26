(() => {
  const url = document.currentScript.dataset.calendar
  const calendar = document.querySelector('#contributions .calendar')
  const grid = calendar.querySelector('.calendar-grid')
  const summary = calendar.querySelector('.calendar-summary')
  const scroll = calendar.querySelector('.calendar-scroll')
  const dayFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })
  const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })
  let previous
  let totalText

  function render({ start, days }) {
    const first = new Date(start)
    const offset = first.getUTCDay()
    const weeks = Math.ceil((offset + days.length) / 7)
    const cells = document.createDocumentFragment()
    function add(column, row, text) {
      const cell = document.createElement('span')
      cell.style.gridColumn = column
      cell.style.gridRow = row
      cell.textContent = text
      cells.append(cell)
      return cell
    }

    const weekdays = ['Mon', 'Wed', 'Fri']
    weekdays.forEach((label, i) => {
      add(1, 3 + 2 * i, label).className = 'calendar-weekday'
    })
    let total = 0
    days.forEach(([count, level], i) => {
      const date = new Date(first.getTime() + i * 86400000)
      const week = Math.floor((offset + i) / 7)
      if (date.getUTCDay() === 0 && date.getUTCDate() <= 7 && week < weeks - 1) {
        add(week + 2, 1, monthFormat.format(date))
      }
      const cell = add(week + 2, date.getUTCDay() + 2, '')
      cell.dataset.level = level
      cell.title = count + (count === 1 ? ' contribution' : ' contributions') + ' on ' + dayFormat.format(date)
      total += count
    })

    grid.style.setProperty('--weeks', weeks)
    grid.replaceChildren(cells)
    totalText = total.toLocaleString('en-US') + ' contributions in the last year'
    summary.textContent = totalText
    calendar.hidden = false
    if (!previous) scroll.scrollLeft = scroll.scrollWidth
  }

  grid.addEventListener('pointerover', event => {
    summary.textContent = event.target.title || totalText
  })
  grid.addEventListener('pointerleave', () => { summary.textContent = totalText })

  async function refresh() {
    if (document.hidden) return
    try {
      const response = await fetch(url, { cache: 'no-cache' })
      if (!response.ok) return
      const data = await response.text()
      if (data === previous) return
      render(JSON.parse(data))
      previous = data
    } catch {
      // Keep the last calendar or the profile link if the site is offline.
    }
  }

  refresh()
  document.addEventListener('visibilitychange', refresh)
  setInterval(refresh, 5 * 60 * 1000)
})()
