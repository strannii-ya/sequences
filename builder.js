// Sequences — piano editor. The working copy stays in memory. Only the explicit
// Save action writes a snapshot to the local progression library.
// Formulas from the app's StudioPatterns.swift, preserving the interval letters.
const formulas = [
  ["major", "", "1–3–5"],
  ["minor", "m", "1–♭3–5"],
  ["diminished", "dim", "1–♭3–♭5"],
  ["augmented", "aug", "1–3–♯5"],
  ["seventh", "7", "1–3–5–♭7"],
  ["major7", "maj7", "1–3–5–7"],
  ["minor7", "m7", "1–♭3–5–♭7"],
  ["minorMajor7", "m(maj7)", "1–♭3–5–7"],
  ["halfDiminished7", "m7♭5", "1–♭3–♭5–♭7"],
  ["diminished7", "dim7", "1–♭3–♭5–♭♭7"],
  ["augmented7", "7(♯5)", "1–3–♯5–♭7"],
  ["augmentedMajor7", "maj7(♯5)", "1–3–♯5–7"],
  ["add2", "add2", "1–2–3–5"],
  ["add9", "add9", "1–3–5–9"],
  ["minorAdd9", "m(add9)", "1–♭3–5–9"],
  ["add11", "add11", "1–3–5–11"],
  ["minorAdd11", "m(add11)", "1–♭3–5–11"],
  ["sixth", "6", "1–3–5–6"],
  ["minor6", "m6", "1–♭3–5–6"],
  ["sixNine", "6/9", "1–3–5–6–9"],
  ["minorSixNine", "m6/9", "1–♭3–5–6–9"],
  ["power", "5", "1–5"],
  ["sus2", "sus2", "1–2–5"],
  ["sus4", "sus4", "1–4–5"],
  ["seventhSus4", "7sus4", "1–4–5–♭7"],
  ["ninthSus4", "9sus4", "1–4–5–♭7–9"],
  ["ninth", "9", "1–3–5–♭7–9"],
  ["major9", "maj9", "1–3–5–7–9"],
  ["minor9", "m9", "1–♭3–5–♭7–9"],
  ["minorMajor9", "m(maj9)", "1–♭3–5–7–9"],
  ["eleventh", "11", "1–3–5–♭7–9–11"],
  ["minor11", "m11", "1–♭3–5–♭7–9–11"],
  ["thirteenth", "13", "1–3–5–♭7–9–11–13"],
  ["major13", "maj13", "1–3–5–7–9–11–13"],
  ["minor13", "m13", "1–♭3–5–♭7–9–11–13"],
  ["seventhFlat5", "7(♭5)", "1–3–♭5–♭7"],
  ["seventhFlat9", "7(♭9)", "1–3–5–♭7–♭9"],
  ["seventhSharp9", "7(♯9)", "1–3–5–♭7–♯9"],
  ["seventhSharp11", "7(♯11)", "1–3–5–♭7–♯11"],
  ["seventhFlat13", "7(♭13)", "1–3–5–♭7–♭13"],
  ["ninthSharp11", "9(♯11)", "1–3–5–♭7–9–♯11"],
  ["major9Sharp11", "maj9(♯11)", "1–3–5–7–9–♯11"],
  ["thirteenthFlat9", "13(♭9)", "1–3–5–♭7–♭9–11–13"],
  ["major7Sharp11", "maj7(♯11)", "1–3–5–7–♯11"],
]
const major = [0,2,4,5,7,9,11]
const romans = ['I','II','III','IV','V','VI','VII']
const letters = 'CDEFGAB'
const pc = n => ((n % 12) + 12) % 12
const letterIndex = step => (step % 7 + 7) % 7
const natural = step => 12 * Math.floor(step / 7) + major[letterIndex(step)]
const accidental = n => (n < 0 ? 'b' : '#').repeat(Math.abs(n))
const pretty = s => s.replaceAll('#', '♯').replaceAll('b', '♭')
const byPitch = (a,b) => a - b
const patterns = new Map()
const maskOf = intervals => intervals.reduce((m,n) => m | (1 << pc(n)), 0)

for (const [id,suffix,formula] of formulas) {
  const tokens = formula.split('–')
  const intervals = tokens.map(token => {
    const steps = Number(token.replace(/[♯♭]/g, '')) - 1
    const alter = (token.match(/♯/g) || []).length - (token.match(/♭/g) || []).length
    return {steps, semitones: natural(steps) + alter}
  })
  const mask = maskOf(intervals.map(i => i.semitones))
  if (!patterns.has(mask)) patterns.set(mask, [])
  patterns.get(mask).push({id,suffix,tokens,intervals})
}

function getKey(root, minor) {
  const text = (minor ? 'C C# D Eb E F F# G G# A Bb B' : 'C Db D Eb E F F# G Ab A Bb B').split(' ')[root]
  const tonic = 35 + letters.indexOf(text[0])
  const fifths = 7 * root - 12 * (tonic - 35) - (minor ? 3 : 0)
  const signs = Array(7).fill(0)
  for (const i of (fifths < 0 ? [6,2,5,1,4,0,3] : [3,0,4,1,5,2,6]).slice(0, Math.abs(fifths))) {
    signs[i] = Math.sign(fifths)
  }
  return {root, minor, tonic, fifths, signs, text, key:text + (minor ? 'm' : '')}
}

function keyLabel(index, minor, lang) {
  const {text} = getKey(index,minor)
  if (lang === 'ru' || lang === 'de') {
    const name = (minor ? 'c cis d es e f fis g gis a b h' : 'C Des D Es E F Fis G As A B H').split(' ')[index]
    return name + (lang === 'ru' ? (minor ? '-moll' : '-dur') : (minor ? '-Moll' : '-Dur'))
  }
  if (lang === 'es') return ['do','re','mi','fa','sol','la','si'][letters.indexOf(text[0])] +
    pretty(text.slice(1)) + (minor ? ' menor' : ' mayor')
  return pretty(text) + (minor ? ' minor' : ' major')
}

function figures({id,suffix}, inversion) {
  const triad = ['', '6', '64'][inversion]
  const seventh = ['7', '65', '43', '42'][inversion]
  switch (id) {
    case 'major': case 'minor': return triad
    case 'diminished': return '°' + triad
    case 'augmented': return '+' + triad
    case 'seventh': case 'minor7': return seventh
    case 'major7': return 'maj' + seventh
    case 'minorMajor7': return '(maj' + seventh + ')'
    case 'diminished7': return '°' + seventh
    case 'halfDiminished7': return 'ø' + seventh
    case 'augmented7': return seventh + '(♯5)'
    case 'augmentedMajor7': return 'maj' + seventh + '(♯5)'
    case 'seventhFlat5': return seventh + '(♭5)'
    case 'sixth': case 'minor6': return '(add6)'
    case 'sixNine': case 'minorSixNine': return '(6/9)'
    case 'minorAdd9': return 'add9'
    case 'minorAdd11': return 'add11'
    default: return id.startsWith('minor') ? suffix.slice(1) : suffix
  }
}

function tone(step, pitch) {
  const sign = pitch - natural(step)
  return {step,pitch,sign,letter:letters[letterIndex(step)] + accidental(sign)}
}
const written = ({step,letter}) => letter + (Math.floor(step / 7) - 1)
function localNote(note,lang) {
  if (lang !== 'de') return pretty(note)
  const [base,a,oct] = note.match(/^([A-G])([b#]*)(-?\d+)$/).slice(1)
  const n = base === 'B' ? 'H' : base
  if (!a.startsWith('b')) return n + 'is'.repeat(a.length) + oct
  if (n === 'H' && a.length === 1) return 'B' + oct
  return (n === 'E' ? 'Es' : n === 'A' ? 'As' : n + 'es') + 'es'.repeat(a.length - 1) + oct
}

// Test a spelling for the entire stack, rather than choosing an accidental
// independently for each pitch. Label the chosen root against the key signature.
function spell(pattern,distance,key) {
  const {tonic,root,signs,fifths} = key
  const {tokens,intervals} = pattern
  const minor = tokens.includes('♭3')
  let best
  major.forEach((value,i) => {
    const delta = pc(distance - value + 6) - 6
    if (Math.abs(delta) > 2) return
    const step = tonic + i
    const pitch = 60 + root + value + delta
    const tones = intervals.map(d => tone(step + d.steps, pitch + d.semitones))
    if (tones.some(p => Math.abs(p.sign) > 2)) return
    let cost = delta === 0 ? 0 : (Math.abs(delta) === 1 ? 8 : 40)
    if (delta) {
      if (signs[step % 7] === tones[0].sign) cost -= 5
      const preferSharp = (tokens.includes('♭5') && minor) || (distance === 6 && fifths >= 0) || (distance === 1 && minor)
      if ((delta > 0) !== preferSharp) cost += 2
      if ([0,4,5,11].includes(distance)) cost += 5
      if (delta === -1 && i === 5 && tokens.includes('♯5')) cost -= 6
    }
    for (const p of tones) {
      if (signs[p.step % 7] !== p.sign) cost++
      if (Math.abs(p.sign) === 2) cost += 6
    }
    if (!best || cost < best.cost) {
      // As in the lessons, vii° denotes the diminished leading-tone chord.
      const leading = i === 6 && distance === 11 && minor && tokens.includes('♭5')
      const alteration = leading ? 0 : tones[0].sign - signs[step % 7]
      const degree = pretty(accidental(alteration)) + (minor ? romans[i].toLowerCase() : romans[i])
      best = {tones,degree,cost}
    }
  })
  return best
}

function readings(notes,key) {
  const classes = Array.from(new Set(notes.map(pc))).sort(byPitch)
  if (classes.length < 2 || classes.length > 7) return []
  const bass = pc(notes[0])
  const results = []
  for (const root of classes) {
    const candidates = patterns.get(maskOf(classes.map(p => p - root))) || []
    const distance = pc(root - key.root)
    for (const pattern of candidates) {
      const {id,suffix} = pattern
      if (id === 'power' && root !== bass) continue
      const spelled = spell(pattern,distance,key)
      if (!spelled) continue
      const {tones,degree} = spelled
      const inversion = tones.findIndex(p => pc(p.pitch) === bass)
      const pitches = notes.map(n => {
        const p = tones.find(p => pc(p.pitch) === pc(n))
        return written({...p,step:p.step + 7 * ((n - p.pitch) / 12)})
      })
      const name = pretty(tones[0].letter) + suffix + (inversion ? '/' + pretty(tones[inversion].letter) : '')
      let priority = inversion ? 3 : 0
      if (id === 'diminished7' && distance === 11) priority -= 4
      if (id === 'add2' || id === 'add9') {
        const close = notes.some(n => pc(n) === root && notes.includes(n+2))
        if (close !== (id === 'add2')) priority++
      }
      results.push({name,degree:degree + figures(pattern,inversion),pitches,priority})
    }
  }
  return results.sort((a,b) => a.priority - b.priority)
}

function plainNotes(notes,key) {
  const pitches = notes.map(n => {
    const start = Math.floor(n / 12) * 7
    let fallback
    for (let step = start - 1; step <= start + 7; step++) {
      if (Math.abs(n - natural(step)) > 1) continue
      const candidate = tone(step,n)
      if (key.signs[letterIndex(step)] === candidate.sign) return candidate
      if (!fallback || !candidate.sign || (fallback.sign && key.fifths < 0)) fallback = candidate
    }
    return fallback
  })
  const used = new Set(pitches.map(p => p.step))
  return pitches.map(p => {
    const step = p.step + p.sign
    if (p.sign && !used.has(step) && Math.abs(p.pitch - natural(step)) === 1 &&
        pitches.some(other => p.step === other.step && p.pitch !== other.pitch)) {
      used.add(step)
      return written(tone(step,p.pitch))
    }
    return written(p)
  })
}

function analyse(chord,key) {
  const {notes,preferred} = chord
  const options = readings(notes,key)
  const reading = options.find(r => r.name === preferred) || options[0]
  const {name,degree,pitches} = reading || {name:'',degree:'',pitches:plainNotes(notes,key)}
  const split = notes.filter(n => n < 60).length
  return {
    options,pitches,
    event:{name,degree,key:key.key,upperNotes:pitches.slice(split),bassNotes:pitches.slice(0,split),length:4,end:true}
  }
}

const empty = () => ({notes:[],preferred:''})
const fresh = (root=0,minor=false) => ({id:null,title:'',root,minor,steps:[],entry:empty(),edit:null,anchor:60})
let working = fresh()

// Until Apply, replacing or moving a bar only changes the working display.
// The spare slot at the end always contains the pending new chord.
function measures(book) {
  const values = book.steps.slice()
  if (book.edit) {
    const {index,position,chord} = book.edit
    values.splice(index,1)
    values.splice(position,0,chord)
  }
  return [...values,book.entry]
}
function snapshot(book) {
  const {root,minor,id,title} = book
  const steps = measures(book)
  if (!book.entry.notes.length) steps.pop()
  if (steps.some(step => !step.notes.length)) return null
  return {root,minor,id,title:title.trim(),steps}
}
function validBook(d) {
  return d && typeof d.id === 'string' && typeof d.title === 'string' && typeof d.minor === 'boolean' &&
    Number.isInteger(d.root) && d.root >= 0 && d.root < 12 && Array.isArray(d.steps) && d.steps.length &&
    d.steps.every(chord => chord && Array.isArray(chord.notes) && chord.notes.length &&
      chord.notes.every((n,i) => Number.isInteger(n) && n >= 0 && n <= 127 && (!i || n > chord.notes[i-1])))
}
const blackKeys = {1:.94,3:2.06,6:3.9,8:5,10:6.1}
const naturalKeys = 'C C# D D# E F F# G G# A A# B'.split(' ')
const noteAt = n => naturalKeys[pc(n)] + (Math.floor(n/12)-1)
function keyRange(width, anchor, notes) {
  const octaves = Math.min(6, Math.floor((Math.floor(width / 30)-1)/7))
  const span = octaves < 2 ? 19 : 12 * octaves
  const extra = octaves < 2 ? 0 : 12 * Math.floor(octaves/2)
  const min = 0, max = 12 * Math.ceil((127-span)/12)
  let start = Math.max(min, Math.min(max, anchor - extra))
  if (notes.length && (notes[0] < start || notes[notes.length-1] > start + span)) {
    const low = Math.floor(notes[0] / 12)*12
    const high = Math.ceil((notes[notes.length-1] - span) / 12)*12
    start = Math.min(low,max,Math.max(start,high))
  }
  return {start,end:Math.min(start+span,127),anchor:start+extra,min,max}
}

export function mountBuilder(root,ctx) {
  const {lang,t,icon,keyboardSound,preparePiano,pianoKey,drawScore,mountPlayer,toast,stop,load,save} = ctx
  const storageKey = 'builder.v1'
  const libraryTitle = t('Мои последовательности','My progressions','Mis progresiones','Meine Akkordfolgen')
  const reset = t('Сбросить','Reset','Restablecer','Zurücksetzen')
  const remove = t('Удалить','Delete','Eliminar','Löschen')
  const cancel = t('Отмена','Cancel','Cancelar','Abbrechen')
  const saved = t('Сохранено','Saved','Guardada','Gespeichert')
  const saveText = t('Сохранить','Save','Guardar','Speichern')
  const nameLabel = t('Название последовательности','Progression name','Nombre de la progresión','Name der Akkordfolge')
  const warning = t('Несохранённые изменения пропадут. Сохранённые последовательности останутся в папке.',
    'Unsaved changes will be lost. Saved progressions will stay in the folder.',
    'Los cambios sin guardar se perderán. Las progresiones guardadas seguirán en la carpeta.',
    'Ungespeicherte Änderungen gehen verloren. Gespeicherte Akkordfolgen bleiben im Ordner.')
  const fail = t('Изменения не сохранены. Проверьте доступ к хранилищу.','Changes not saved. Check access to local storage.',
    'No se guardaron los cambios. Compruebe el acceso al almacenamiento.','Speichern fehlgeschlagen. Prüfen Sie den Zugriff auf den Gerätespeicher.')
  const chooseKey = t('Тональность','Key','Tonalidad','Tonart')
  const clearNotes = t('Очистить выбранные ноты','Clear selected notes','Borrar las notas seleccionadas','Ausgewählte Töne löschen')
  const deleteBar = t('Удалить такт','Delete measure','Eliminar compás','Takt löschen')
  const button = (action,symbol,label) => '<button type="button" class="icon-btn" data-bld="'+action+'" aria-label="'+label+'" title="'+label+'">'+icon(symbol)+'</button>'
  const el = document.createElement('div')
  el.className = 'bld'
  root.replaceChildren(el)
  el.innerHTML =
    '<div class="bld-top">' +
      '<label class="bld-pick"><span></span>'+icon('chevron')+'<select aria-label="'+chooseKey+'"></select></label>' +
      '<div class="segmented bld-mode">' +
        '<button type="button" data-bld="major">'+t('Мажор','Major','Mayor','Dur')+'</button>' +
        '<button type="button" data-bld="minor">'+t('Минор','Minor','Menor','Moll')+'</button>' +
      '</div>'+button('open','folder',libraryTitle) +
    '</div>' +
    '<div class="card bld-editor">' +
      '<div class="bld-head">' +
        '<div class="bld-read" aria-live="polite" aria-atomic="true"><div class="bld-name"></div><div class="bld-notes"></div></div>' +
        '<div class="bld-tools">' +
          button('back','left',t('Переместить такт влево','Move measure left','Mover el compás a la izquierda','Takt nach links verschieben')) +
          button('forward','right',t('Переместить такт вправо','Move measure right','Mover el compás a la derecha','Takt nach rechts verschieben')) +
          button('clear','trash',clearNotes) +
        '</div>' +
      '</div>' +
      '<div class="bld-piano" role="group" aria-label="'+t('Клавиатура','Keyboard','Teclado','Klaviatur')+'"></div>' +
      '<div class="bld-footer">' +
        button('lower','left',t('Октавой ниже','Octave down','Una octava abajo','Oktave tiefer')) +
        '<span class="bld-range"></span>' +
        button('higher','right',t('Октавой выше','Octave up','Una octava arriba','Oktave höher')) +
        '<button type="button" class="primary" data-bld="next"></button>' +
      '</div>' +
      '<div class="bld-midi" hidden>'+icon('piano')+'<span></span></div>' +
    '</div>' +
    '<div class="card bld-sheet">' +
      '<div class="bld-status"><span></span><button type="button" data-bld="cancel">'+cancel+'</button></div>' +
      '<div class="bld-score"></div>' +
      '<div class="bld-player"></div>' +
      '<label class="bld-title">'+icon('edit')+'<input type="text" maxlength="160" placeholder="'+nameLabel+'" aria-label="'+nameLabel+'" enterkeyhint="done"></label>' +
      '<div class="bld-actions">' +
        '<button type="button" class="chip" data-bld="reset">'+icon('reset')+reset+'</button>' +
        '<button type="button" class="primary" data-bld="save"></button>' +
      '</div>' +
    '</div>' +
    '<button type="button" class="card bld-library" data-bld="shelf">'+icon('folder')+'<span>'+libraryTitle+'</span><span class="bld-count"></span>'+icon('right')+'</button>' +
    '<dialog class="bld-dialog"></dialog>'

  const $ = sel => el.querySelector(sel)
  const control = action => $('[data-bld="'+action+'"]')
  const piano = $('.bld-piano'), score = $('.bld-score'), player = $('.bld-player')
  const nameField = $('.bld-title input'), picker = $('.bld-pick select'), dialog = $('.bld-dialog')
  let draft = working
  let docs = readLibrary() || []
  let currentRange, currentReadout, playerCleanup, onConfirm, resizeTimer, lastWidth = 0, destroyed = false
  let repeat = false, midiRefresh = 0
  const down = new Map()
  const activeIdx = () => draft.edit?.position ?? draft.steps.length
  const selected = () => draft.edit?.chord ?? draft.entry
  const replaceSelected = next => {
    if (draft.edit) draft.edit.chord = next
    else draft.entry = next
  }

  function readLibrary() {
    try {
      const entries = load(storageKey,[])
      if (Array.isArray(entries) && entries.every(validBook)) return entries
    } catch {}
    toast(t('Не удалось открыть сохранённые последовательности.','Could not open saved progressions.',
      'No se pudieron abrir las progresiones guardadas.','Gespeicherte Folgen konnten nicht geöffnet werden.'))
    return null
  }
  function changed() {
    const previous = docs.find(d => d.id === draft.id)
    if (!previous) return Boolean(draft.steps.length || draft.entry.notes.length || draft.title.trim())
    return JSON.stringify(snapshot(draft)) !== JSON.stringify(previous)
  }
  function writeLibrary(entries) {
    try {
      if (save(storageKey,entries)) {
        docs = entries
        return true
      }
    } catch {}
    toast(fail)
    return false
  }
  function openDoc(doc) {
    stop()
    draft = working = {...fresh(),...doc}
    render(true)
  }
  function storeDoc() {
    const next = snapshot(draft)
    if (!next?.steps.length) return
    const latest = readLibrary()
    if (!latest) return
    next.id ||= globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)
    if (writeLibrary([next,...latest.filter(d => d.id !== next.id)])) {
      draft = working = {...fresh(),...next,anchor:draft.anchor}
      render()
      toast(saved)
    }
  }

  function showDialog(title) {
    down.clear()
    stop()
    dialog.replaceChildren()
    const heading = document.createElement('div')
    heading.className = 'bld-dialog-header'
    heading.innerHTML = '<strong></strong>'+button('close','close',t('Закрыть','Close','Cerrar','Schließen'))
    heading.firstChild.textContent = title
    dialog.append(heading)
    dialog.setAttribute('aria-label',title)
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
  }
  function confirmAction(question,details,label,action,back=null) {
    showDialog(question)
    onConfirm = action
    dialog.insertAdjacentHTML('beforeend','<p></p><div class="bld-actions"><button type="button" class="chip" data-bld="'+
      (back ? 'shelf' : 'close')+'">'+cancel+'</button><button type="button" class="primary" data-bld="confirm">'+label+'</button></div>')
    dialog.querySelector('p').textContent = details
    dialog.querySelector('.bld-actions button').focus()
  }
  function shelf() {
    const latest = readLibrary()
    if (!latest) return
    docs = latest
    refreshActions()
    showDialog(libraryTitle)
    if (!docs.length) {
      const emptyText = document.createElement('p')
      emptyText.textContent = t('Здесь появятся последовательности, которые вы сохраните в конструкторе.',
        'Progressions you save in the builder will appear here.',
        'Aquí aparecerán las progresiones que guarde en el constructor.',
        'Hier erscheinen die im Akkordbaukasten gespeicherten Folgen.')
      dialog.append(emptyText)
    }
    docs.forEach((doc,i) => {
      const key = getKey(doc.root,doc.minor)
      const preview = doc.steps.map(c => {
        const {event,pitches} = analyse(c,key)
        return event.name || pitches.map(p => localNote(p,lang)).join(' ')
      }).join(' · ')
      const row = document.createElement('div')
      row.className = 'bld-doc'
      row.innerHTML = '<button type="button" class="bld-load" data-bld="load" data-index="'+i+'"><strong></strong><span></span><small></small></button>' +
        button('delete','trash',remove)
      row.querySelector('strong').textContent = doc.title || preview
      row.querySelector('span').textContent = doc.title ? preview : ''
      row.querySelector('small').textContent = keyLabel(doc.root,doc.minor,lang)
      if (doc.id === draft.id) row.querySelector('small').insertAdjacentHTML('beforeend',icon('check'))
      row.lastElementChild.dataset.index = i
      row.lastElementChild.setAttribute('aria-label',remove+' '+(doc.title || preview))
      dialog.append(row)
    })
  }
  function requestDelete(doc) {
    confirmAction(t('Удалить последовательность?','Delete progression?','¿Eliminar la progresión?','Akkordfolge löschen?'),
      doc.title || keyLabel(doc.root,doc.minor,lang),remove,() => {
        const removeCurrent = draft.id === doc.id && !changed()
        const latest = readLibrary()
        if (latest && writeLibrary(latest.filter(d => d.id !== doc.id))) {
          if (removeCurrent) openDoc(fresh(draft.root,draft.minor))
          else if (draft.id === doc.id) draft.id = null
        }
        shelf()
      },true)
  }

  function showKeyboard(reveal=false) {
    const notes = selected().notes
    const width = piano.clientWidth || 320
    lastWidth = width
    const anchor = draft.edit?.anchor ?? draft.anchor
    const range = keyRange(width,anchor,reveal ? notes : [])
    if (draft.edit) draft.edit.anchor = range.anchor
    else draft.anchor = range.anchor
    if (range.start !== currentRange?.start || range.end !== currentRange?.end) {
      currentRange = range
      const {start,end,min,max} = range
      preparePiano(start,end)
      const whites = naturalKeys.slice(0,pc(end)+1).filter((_,i) => !blackKeys[i]).length + Math.floor((end-start)/12)*7
      let html = '', white = 0
      for (let n=start; n<=end; n++) {
        const dark = blackKeys[pc(n)]
        const x = dark ? Math.floor((n-start)/12)*7 + dark - .305 : white++
        const label = localNote(noteAt(n),lang)
        html += '<button type="button" class="bld-key '+(dark ? 'bld-black' : 'bld-white')+
          '" data-pitch="'+n+'" aria-label="'+label+'" style="left:'+(100*x/whites)+'%;width:'+
          (100*(dark ? .61 : 1)/whites)+'%">'+(dark ? '' : label.replace(/-?\d+$/, ''))+'</button>'
      }
      piano.innerHTML = html
      $('.bld-range').textContent = noteAt(start)+'–'+noteAt(end)
      control('lower').disabled = start <= min
      control('higher').disabled = start >= max
    }
    for (const k of piano.children) k.setAttribute('aria-pressed',String(notes.includes(+k.dataset.pitch)))
  }

  function refreshActions() {
    const changedNow = changed()
    const savedNow = !changedNow && docs.some(d => d.id === draft.id)
    const canSave = changedNow && Boolean(snapshot(draft)?.steps.length)
    const saveButton = control('save')
    saveButton.disabled = !canSave
    saveButton.classList.toggle('bld-saved',savedNow)
    saveButton.innerHTML = savedNow ? icon('check') + saved : icon('save') + saveText
    control('reset').disabled = !draft.steps.length && !draft.entry.notes.length && !draft.title
    $('.bld-count').textContent = docs.length
  }

  function showReading() {
    const {event,options,pitches} = currentReadout
    const name = $('.bld-name')
    if (event.name) {
      const reading = '<b>'+event.name+'</b><span> · </span><b>'+event.degree+'</b>'
      if (options.length > 1) {
        const alt = t('Другие обозначения','Other chord names','Otros nombres','Andere Bezeichnungen')
        name.innerHTML = '<label class="bld-pick"><span>'+reading+'</span>'+icon('chevron')+'<select aria-label="'+alt+'">' +
          options.map((o,i) => '<option value="'+i+'"'+(o.name === event.name ? ' selected' : '')+'>'+
            o.name+' · '+o.degree+'</option>').join('')+'</select></label>'
      } else name.innerHTML = reading
    } else {
      name.replaceChildren()
      const prompt = document.createElement('span')
      prompt.className = 'bld-prompt'
      prompt.textContent = pitches.length ? t('Ноты','Notes','Notas','Töne') :
        t('Выберите ноты','Select notes','Elija notas','Töne wählen')
      name.append(prompt)
    }
    $('.bld-notes').textContent = pitches.map(p => localNote(p,lang)).join('  ')
    control('back').disabled = !draft.edit || draft.edit.position < 1
    control('forward').disabled = !draft.edit || draft.edit.position >= draft.steps.length-1
    const clearLabel = draft.edit ? deleteBar : clearNotes
    control('clear').title = clearLabel
    control('clear').setAttribute('aria-label',clearLabel)
    control('clear').disabled = !draft.edit && !pitches.length
    const next = control('next')
    next.disabled = !pitches.length
    next.innerHTML = draft.edit ?
      icon('check') + t('Применить','Apply','Aplicar','Übernehmen') :
      icon('plus') + t('Следующий','Next','Siguiente','Weiter')
    const status = $('.bld-status')
    status.hidden = !draft.edit
    if (draft.edit) status.firstChild.textContent = t('Такт','Measure','Compás','Takt')+' '+(activeIdx()+1)
  }

  function render(reveal=false) {
    if (midiRefresh) {
      clearTimeout(midiRefresh)
      midiRefresh = 0
      reveal = true
    }
    playerCleanup?.()
    playerCleanup = null
    const key = getKey(draft.root,draft.minor)
    const all = measures(draft).map(c => analyse(c,key))
    const events = all.map(a => a.event)
    const active = activeIdx()
    currentReadout = all[active]
    const bass = events.some(e => e.bassNotes.length > 0) ||
      Boolean(draft.edit && draft.steps[draft.edit.index].notes[0] < 60)
    $('.bld-pick > span').textContent = keyLabel(draft.root,draft.minor,lang)
    if (picker.dataset.mode !== String(draft.minor)) {
      picker.dataset.mode = String(draft.minor)
      picker.innerHTML = naturalKeys.map((_,n) => '<option value="'+n+'">'+keyLabel(n,draft.minor,lang)+'</option>').join('')
    }
    picker.value = String(draft.root)
    for (const mode of ['minor','major']) {
      const picked = draft.minor === (mode === 'minor')
      control(mode).classList.toggle('active',picked)
      control(mode).setAttribute('aria-pressed',String(picked))
    }
    showReading()
    showKeyboard(reveal)
    drawScore(score,events,{active,bass,onTap:selectMeasure})
    const playable = events.slice(0, draft.steps.length + (draft.entry.notes.length ? 1 : 0))
    if (playable.length && (!draft.edit || selected().notes.length)) {
      player.hidden = false
      playerCleanup = mountPlayer(player,playable,{score,bass,active,center:'',loop:repeat,onLoop:v => {repeat=v}})
    } else {
      player.replaceChildren()
      player.hidden = true
    }
    if (nameField.value !== draft.title) nameField.value = draft.title
    refreshActions()
  }

  function selectMeasure(index) {
    stop()
    if (index !== activeIdx()) {
      if (index === draft.steps.length) {
        draft.edit = null
      } else {
        const order = draft.steps.map((_,i) => i)
        if (draft.edit) order.splice(draft.edit.position,0,order.splice(draft.edit.index,1)[0])
        const n = order[index]
        draft.edit = {index:n,position:n,chord:draft.steps[n],anchor:draft.anchor}
      }
      render(true)
    }
    if (selected().notes.length) keyboardSound(currentReadout.pitches)
  }

  function move(delta) {
    if (!draft.edit) return
    const i = draft.edit.position, j = i + delta
    if (j < 0 || j >= draft.steps.length) return
    const group = index => score.querySelector('[data-score-index="'+index+'"]')
    const before = [group(i)?.getBoundingClientRect(),group(j)?.getBoundingClientRect()]
    draft.edit.position = j
    render()
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    for (let k=0;k<2;k++) {
      const target = group(k===0 ? j : i)
      if (!target?.animate || !before[k]) continue
      const box = target.getBoundingClientRect()
      const scale = target.getScreenCTM?.()?.a || 1
      const dx = (before[k].x - box.x) / scale, dy = (before[k].y - box.y) / scale
      target.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'translate(0,0)'}],{duration:245,easing:'ease-in-out'})
    }
  }

  // Mirror the iOS builder. A new attack captures the whole grip. Lifting
  // a key changes only the physical state, never the displayed draft.
  const unwatch = ctx.watchMidi?.({
    source(name) {
      const row = $('.bld-midi')
      row.hidden = !name
      row.querySelector('span').textContent = name ? 'MIDI · ' + name : ''
    },
    reset(channel) {
      if (channel === undefined) down.clear()
      else for (const id of down.keys()) if ((id >> 7) === channel) down.delete(id)
    },
    key(channel,n,pressed) {
      if (destroyed || dialog.open || document.body.classList.contains('menu-open')) return
      const id = (channel << 7) | n
      if (!pressed) { down.delete(id); return }
      const notes = new Set(down.values())
      down.set(id,n)
      if (notes.has(n)) return
      notes.add(n)
      // The audio engine has already sounded the key. Redrawing a chord
      // must not replay its other notes or call the touchscreen toggle.
      replaceSelected({notes:Array.from(notes).sort(byPitch),preferred:''})
      if (!midiRefresh) {
        stop()
        // Group near-simultaneous USB and Bluetooth arrivals in one redraw.
        midiRefresh = setTimeout(() => { midiRefresh = 0; render(true) }, 8)
      }
    }
  })

  function press(n) {
    const notes = new Set(selected().notes)
    const added = !notes.delete(n)
    if (added) notes.add(n)
    pianoKey(n,added)
    replaceSelected({notes:Array.from(notes).sort(byPitch),preferred:''})
    render()
  }
  function advance() {
    if (!selected().notes.length) return
    if (midiRefresh) render(true)
    replaceSelected({...selected(),preferred:currentReadout.event.name})
    if (draft.edit) {
      draft.steps = measures(draft).slice(0,-1)
      draft.edit = null
    } else {
      draft.steps = [...draft.steps,draft.entry]
      draft.entry = empty()
    }
    render(true)
  }
  function shift(delta) {
    if (draft.edit) draft.edit.anchor += delta*12
    else draft.anchor += delta*12
    showKeyboard()
  }
  const actions = {
    major(){ draft.minor = false; render() },
    minor(){ draft.minor = true; render() },
    back(){ move(-1) },
    forward(){ move(1) },
    lower(){ shift(-1) },
    higher(){ shift(1) },
    clear(){
      if (draft.edit) {
        draft.steps = draft.steps.filter((_,i) => i !== draft.edit.index)
        draft.edit = null
      } else draft.entry = empty()
      render(true)
    },
    cancel(){ draft.edit = null; render(true) },
    next:advance,
    save:storeDoc,
    reset(){
      const clear = () => openDoc(fresh(draft.root,draft.minor))
      if (changed()) confirmAction(t('Начать заново?','Start over?','¿Empezar de nuevo?','Neu anfangen?'),warning,reset,clear)
      else clear()
    },
    open:shelf,
    shelf,
    close(){ dialog.close() },
    confirm(){ dialog.close(); onConfirm?.() },
    delete(btn){ requestDelete(docs[+btn.dataset.index]) },
    load(btn){
      const doc = docs[+btn.dataset.index]
      const open = () => {
        dialog.close()
        openDoc(doc)
        el.scrollIntoView({block:'nearest'})
      }
      if (!changed()) open()
      else confirmAction(t('Открыть последовательность?','Open progression?','¿Abrir la progresión?','Akkordfolge öffnen?'),warning,
        t('Открыть','Open','Abrir','Öffnen'),open,true)
    }
  }
  // Pointer-down allows several keys to be played together. Click with
  // detail zero keeps the same controls usable by keyboard and VoiceOver.
  piano.addEventListener('pointerdown',e => {
    const k = e.target.closest('[data-pitch]')
    if (!k || e.button !== 0) return
    e.preventDefault()
    press(+k.dataset.pitch)
  })
  piano.addEventListener('click',e => {
    const k = e.target.closest('[data-pitch]')
    if (k && (!window.PointerEvent || e.detail === 0)) press(+k.dataset.pitch)
  })
  el.addEventListener('click',e => {
    const action = e.target.closest('[data-bld]')
    if (!action || action.disabled || !el.contains(action)) return
    stop()
    actions[action.dataset.bld]?.(action)
  })
  el.addEventListener('change',e => {
    if (e.target === picker) {
      stop()
      draft.root = Number(picker.value)
      render()
      picker.focus({preventScroll:true})
    } else if (e.target.matches('.bld-name select')) {
      const chosen = currentReadout.options[+e.target.value]
      if (chosen) {
        stop()
        replaceSelected({...selected(),preferred:chosen.name})
        render()
        $('.bld-name select')?.focus({preventScroll:true})
      }
    }
  })
  nameField.addEventListener('input',() => {
    draft.title = nameField.value
    refreshActions()
  })
  nameField.addEventListener('keydown',e => {
    if (e.key === 'Enter' && !e.isComposing) nameField.blur()
  })
  dialog.addEventListener('click',e => {
    if (e.target !== dialog) return
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close()
  })

  render(true)
  function resize() {
    if (destroyed || !piano.clientWidth || piano.clientWidth === lastWidth) return
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => { if (!destroyed) showKeyboard(true) },50)
  }
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
  observer?.observe(piano)
  window.addEventListener('resize',resize)
  return function unmount() {
    destroyed = true
    unwatch?.()
    if (midiRefresh) clearTimeout(midiRefresh)
    observer?.disconnect()
    clearTimeout(resizeTimer)
    window.removeEventListener('resize',resize)
    if (dialog.open) dialog.close()
    playerCleanup?.()
    stop()
    el.remove()
  }
}
