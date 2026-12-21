// The original four-language material from Sequences 0.6.13 (StudioPatterns & ReferenceView).
const modeGroups = [
  {"id":"diatonic","title":["Диатонические лады","Diatonic modes","Modos diatónicos","Diatonische Modi"]},
  {"id":"variants","title":["Виды мажора и минора","Forms of major and minor","Escalas mayores y menores","Dur- und Mollvarianten"]},
  {"id":"melodic","title":["Лады мелодического минора","Modes of melodic minor","Modos de la escala menor melódica","Modi der melodischen Molltonleiter"]},
  {"id":"harmonic","title":["Лады гармонического минора","Modes of harmonic minor","Modos de la escala menor armónica","Modi der harmonischen Molltonleiter"]},
  {"id":"pentatonic","title":["Пентатоники","Pentatonic scales","Escalas pentatónicas","Pentatonische Skalen"]},
  {"id":"blues","title":["Блюзовые и бибоповые","Blues and bebop","Blues y bebop","Blues und Bebop"]},
  {"id":"symmetric","title":["Симметричные и хроматический","Symmetric and chromatic scales","Escalas simétricas y escala cromática","Symmetrische Skalen und Chromatik"]},
  {"id":"world","title":["Традиционные названия","Traditional names","Nombres tradicionales","Traditionelle Bezeichnungen"]},
];

const modes = [
  {"id":"ionian","group":"diatonic","aliases":"натуральный мажор major ionian","formula":"1 2 3 4 5 6 7","title":["Ионийский","Ionian","Jónico","Ionisch"],"feature":["Натуральный мажор","The major scale","Escala mayor natural","Natürliches Dur"],"explanation":["В ионийском ладу ступени совпадают с натуральным мажором. Над тоникой звучит большая терция, а от VII ступени до верхней тоники — полутон.\n\nСпойте 7–1. Затем понизьте VII ступень на полутон и сравните получившийся ход с миксолидийским ♭7–1.","Ionian has the notes of the major scale. Sing 7–1, then switch to Mixolydian and sing ♭7–1 over the same tonic.","El modo jónico tiene las mismas notas que la escala mayor. Cante 7–1 y compárelo con ♭7–1 en el mixolidio sobre la misma tónica.","Ionisch hat dieselben Töne wie die Durtonleiter. Singen Sie 7–1 und vergleichen Sie den Leittonschritt mit ♭7–1 in Mixolydisch."]},
  {"id":"dorian","group":"diatonic","aliases":"dorian","formula":"1 2 ♭3 4 5 6 ♭7","title":["Дорийский","Dorian","Dórico","Dorisch"],"feature":["Минорная терция, большая секста","Minor third, major sixth","Tercera menor y sexta mayor","Kleine Terz und große Sexte"],"explanation":["В дорийском ладу VI ступень на полтона выше, чем в натуральном миноре. VII ступень у них одинаковая.\n\nСыграйте в ля миноре ми–фа–соль, затем ми–фа♯–соль. С фа-диезом трезвучие на IV ступени становится мажорным. Сравните ре–фа–ля и ре–фа♯–ля.","The sixth lies a half step higher than in natural minor. Sing 5–♯6–7, then lower the middle note to hear the Aeolian 5–6–7.","La sexta mayor distingue el dórico del eólico. Compare los giros 5–♯6–7 y 5–6–7 sobre la misma tónica.","Die sechste Stufe liegt einen Halbton höher als im natürlichen Moll. Vergleichen Sie 5–♯6–7 mit der äolischen Wendung 5–6–7."],"minor":true},
  {"id":"phrygian","group":"diatonic","aliases":"phrygian","formula":"1 ♭2 ♭3 4 5 ♭6 ♭7","title":["Фригийский","Phrygian","Frigio","Phrygisch"],"feature":["Полутон над тоникой","Half step above the tonic","Semitono sobre la tónica","Halbton über dem Grundton"],"explanation":["Понизьте II ступень натурального минора. Теперь между тоникой и II ступенью полутон.\nСыграйте ля–си♭–до. Затем сыграйте ля–си♭–до♯. Получится начало фригийского доминантового лада.","Lower the second degree of natural minor and play 1–♭2–1. Add a minor third for Phrygian or a major third for Phrygian dominant.","Al bajar el segundo grado de la escala menor natural se obtiene el modo frigio. Toque 1–♭2–1 y añada una tercera menor o mayor para comparar el frigio con el frigio dominante.","Erniedrigen Sie im natürlichen Moll die zweite Stufe um einen Halbton. Spielen Sie 1–♭2–1. Ergänzen Sie dann die kleine Terz für Phrygisch oder die große Terz für Phrygisch-Dominant."],"minor":true},
  {"id":"lydian","group":"diatonic","aliases":"lydian","formula":"1 2 3 ♯4 5 6 7","title":["Лидийский","Lydian","Lidio","Lydisch"],"feature":["Повышенная 4-я ступень","Raised fourth degree","Cuarto grado elevado","Erhöhte vierte Stufe"],"explanation":["В лидийском ладу IV ступень на полтона выше, чем в натуральном мажоре. Между тоникой и ♯4 образуется увеличенная кварта.\n\nУдерживайте тонику и сыграйте 3–4–5, а затем 3–♯4–5.","The raised fourth forms an augmented fourth with the tonic. Hold the tonic and compare 3–4–5 with 3–♯4–5.","El cuarto grado elevado forma una cuarta aumentada con la tónica. Mantenga la tónica y compare 3–4–5 con 3–♯4–5.","Die erhöhte vierte Stufe bildet mit dem Grundton eine übermäßige Quarte. Halten Sie den Grundton und vergleichen Sie 3–4–5 mit 3–♯4–5."]},
  {"id":"mixolydian","group":"diatonic","aliases":"mixolydian","formula":"1 2 3 4 5 6 ♭7","title":["Миксолидийский","Mixolydian","Mixolidio","Mixolydisch"],"feature":["Мажор без вводного тона","Major without a leading tone","Mayor sin sensible","Dur ohne Leitton"],"explanation":["В миксолидийском ладу VII ступень на полтона ниже, чем в натуральном мажоре. От си♭ до тоники до остаётся целый тон.\n\nСыграйте до–си♭–до, затем до–си–до. В обороте C–B♭–F–C прислушайтесь к звучанию трезвучия на низкой VII ступени.","The seventh degree lies a whole step below the tonic. Compare 1–♭7–1 with 1–7–1, then play I–♭VII–IV–I.","El séptimo grado está un tono por debajo de la tónica. Compare 1–♭7–1 con 1–7–1 y toque I–♭VII–IV–I.","Die siebte Stufe liegt einen Ganzton unter dem Grundton. Vergleichen Sie 1–♭7–1 und 1–7–1, dann spielen Sie I–♭VII–IV–I."]},
  {"id":"aeolian","group":"diatonic","aliases":"натуральный минор natural minor aeolian","formula":"1 2 ♭3 4 5 ♭6 ♭7","title":["Эолийский","Aeolian","Eólico","Äolisch"],"feature":["Натуральный минор","Natural minor","Escala menor natural","Natürliches Moll"],"explanation":["Эолийский звукоряд совпадает с натуральным минором. Терция, секста и септима над тоникой — малые.\n\nПовысьте VI ступень на полутон, чтобы получить дорийский лад. Верните её на место и повысьте VII ступень. Получится гармонический минор.","Raise only the sixth to hear Dorian. Return to natural minor and raise only the seventh to hear harmonic minor.","Eleve solo el sexto grado para obtener el modo dórico. Vuelva a la escala menor natural y eleve solo el séptimo grado para obtener la menor armónica.","Erhöhen Sie im natürlichen Moll die sechste Stufe, um Dorisch zu hören. Kehren Sie anschließend zu Äolisch zurück und erhöhen Sie nur die siebte Stufe. So entsteht harmonisches Moll."],"minor":true},
  {"id":"locrian","group":"diatonic","aliases":"locrian","formula":"1 ♭2 ♭3 4 ♭5 ♭6 ♭7","title":["Локрийский","Locrian","Locrio","Lokrisch"],"feature":["Пониженные ступени 2 и 5","Lowered second and fifth degrees","Segundo y quinto grados rebajados","Erniedrigte zweite und fünfte Stufe"],"explanation":["От фригийского лада локрийский отличается пониженной V ступенью. Поэтому трезвучие 1–3–♭5 уменьшённое.\n\nСыграйте 1–3–5 и опустите квинту на полутон. Сохраните этот звук и в сопровождении.","Lower the fifth of Phrygian. Now degrees 1, 3 and ♭5 form a diminished triad. Hold 1 and ♭5 as you play the scale.","Al bajar el quinto grado del frigio se obtiene el locrio. Sobre el primer grado se forma una tríada disminuida. Toque 1–3–♭5 y mantenga la quinta disminuida en el acompañamiento.","Auf der ersten Stufe steht ein verminderter Dreiklang. Erniedrigen Sie die fünfte Stufe von Phrygisch und behalten Sie die verminderte Quinte auch in der Begleitung bei."],"minor":true},
  {"id":"harmonic-minor","group":"variants","aliases":"harmonic minor","formula":"1 2 ♭3 4 5 ♭6 7","title":["Гармонический минор","Harmonic minor","Menor armónica","Harmonisches Moll"],"feature":["Повышенная VII ступень","Raised seventh","Séptimo grado elevado","Erhöhte siebte Stufe"],"explanation":["В гармоническом миноре повышена только VII ступень натурального минора. Между VI и повышенной VII возникает увеличенная секунда, а до тоники остаётся полутон.\n\nСравните 5–6–7–1 и 5–6–♯7–1.","Raise only the seventh of natural minor. The interval from 6 to ♯7 is an augmented second. Compare 5–6–7–1 with 5–6–♯7–1.","Eleve solo el séptimo grado de la escala menor natural. Entre 6 y ♯7 se forma una segunda aumentada. Compare 5–6–7–1 con 5–6–♯7–1.","Erhöhen Sie im natürlichen Moll nur die siebte Stufe. Zwischen 6 und ♯7 entsteht eine übermäßige Sekunde. Vergleichen Sie 5–6–7–1 und 5–6–♯7–1."],"minor":true},
  {"id":"melodic-minor","group":"variants","aliases":"мелодический минор джазовый minor melodic jazz minor","formula":"1 2 ♭3 4 5 6 7","title":["Мелодический минор — вверх","Ascending melodic minor","Menor melódica ascendente","Melodisches Moll aufwärts"],"feature":["Минорная терция, повышенные ступени 6 и 7","Minor third with raised sixth and seventh degrees","Tercera menor con los grados sexto y séptimo elevados","Kleine Terz, erhöhte sechste und siebte Stufe"],"explanation":["В восходящем мелодическом миноре повышены VI и VII ступени натурального минора. Сыграйте 5–♯6–♯7–1. Вниз в этом упражнении идём по натуральному минору, 1–7–6–5.\n\nВ джазе часто используют восходящий вариант в обоих направлениях.","Raise degrees 6 and 7 of natural minor on the way up, 5–♯6–♯7–1. This exercise descends in natural minor, 1–7–6–5. In jazz the ascending form is often used both ways.","Al subir, eleve los grados sexto y séptimo de la escala menor natural y toque 5–♯6–♯7–1. Al bajar, este ejercicio vuelve a la menor natural, 1–7–6–5. En el jazz se usa a menudo la forma ascendente en ambos sentidos.","Aufwärts sind die sechste und siebte Stufe gegenüber natürlichem Moll erhöht. Spielen Sie 5–♯6–♯7–1. Abwärts folgt hier natürliches Moll mit 1–7–6–5. Im Jazz verwendet man oft in beiden Richtungen die aufsteigende Form."],"minor":true},
  {"id":"harmonic-major","group":"variants","aliases":"harmonic major","formula":"1 2 3 4 5 ♭6 7","title":["Гармонический мажор","Harmonic major","Mayor armónica","Harmonisches Dur"],"feature":["Мажор с пониженной 6-й ступенью","Major with a lowered sixth degree","Mayor con el sexto grado rebajado","Dur mit erniedrigter sechster Stufe"],"explanation":["Понижение 6-й ступени даёт минорную субдоминанту и увеличенную секунду ♭6–7.\n\nСыграйте I–iv–I, затем 5–♭6–7–1. Сравните с натуральным мажором.","Lowering the sixth gives a minor subdominant and an augmented second from ♭6 to 7. Play I–iv–I, then 5–♭6–7–1.","Al rebajar el sexto grado aparecen la subdominante menor y la segunda aumentada ♭6–7. Toque I–iv–I y después 5–♭6–7–1.","Durch die erniedrigte sechste Stufe entstehen die Mollsubdominante und die übermäßige Sekunde ♭6–7. Spielen Sie I–iv–I und dann 5–♭6–7–1."]},
  {"id":"dorian-flat2","group":"melodic","aliases":"phrygian natural 6 phrygian dorian","formula":"1 ♭2 ♭3 4 5 6 ♭7","title":["Дорийский ♭2","Dorian ♭2","Dórico ♭2","Dorisch ♭2"],"feature":["Пониженная 2-я ступень при большой сексте","Lowered second degree and major sixth","Segundo grado rebajado y sexta mayor","Erniedrigte zweite Stufe und große Sexte"],"explanation":["Сыграйте восходящий мелодический минор со II ступени. В новом звукоряде встретятся малая секунда фригийского лада и большая секста дорийского.\n\nСыграйте ля–си♭–до, затем ми–фа♯–соль. Замените фа♯ на фа и сравните с фригийским ладом.","The second mode of melodic minor combines the Phrygian second with the Dorian sixth. Alternate 1–♭2–3 and 5–♯6–7.","El segundo modo de la escala menor melódica combina la segunda menor del frigio con la sexta mayor del dórico. Alterne 1–♭2–3 y 5–♯6–7.","Der zweite Modus der melodischen Molltonleiter verbindet die phrygische Sekunde mit der dorischen Sexte. Wechseln Sie zwischen 1–♭2–3 und 5–♯6–7."],"minor":true},
  {"id":"lydian-augmented","group":"melodic","aliases":"lydian augmented лидийский ♯5","formula":"1 2 3 ♯4 ♯5 6 7","title":["Лидийский увеличенный","Lydian augmented","Lidio aumentado","Lydisch übermäßig"],"feature":["Повышенные ступени 4 и 5","Raised fourth and fifth degrees","Cuarto y quinto grados elevados","Erhöhte vierte und fünfte Stufe"],"explanation":["Третий лад восходящего мелодического минора. От лидийского его отличает повышенная V ступень. На тонике получается увеличенное трезвучие.\n\nСравните до–ми–соль и до–ми–соль♯. Оставьте увеличенное трезвучие в левой руке и сыграйте правой фа♯–соль♯.","The third mode of melodic minor has an augmented triad on the first degree. Compare 1–3–5 with 1–3–♯5, then add ♯4.","El tercer modo de la menor melódica tiene una tríada aumentada sobre el primer grado. Compare 1–3–5 con 1–3–♯5 y añada ♯4.","Im dritten Modus der melodischen Molltonleiter steht auf der ersten Stufe ein übermäßiger Dreiklang. Vergleichen Sie 1–3–5 mit 1–3–♯5 und ergänzen Sie ♯4."]},
  {"id":"lydian-dominant","group":"melodic","aliases":"акустический lydian dominant overtone","formula":"1 2 3 ♯4 5 6 ♭7","title":["Лидийский доминантовый","Lydian dominant","Lidio dominante","Lydisch-Dominant"],"feature":["Лидийская кварта и малая септима","Lydian fourth and minor seventh","Cuarta aumentada y séptima menor","Lydische Quarte und kleine Septime"],"explanation":["Четвёртый лад мелодического минора называют также акустическим. С лидийским его роднит повышенная IV ступень, с миксолидийским пониженная VII.\n\nВ до сыграйте C7 и добавьте фа-диез над аккордом. Это увеличенная ундецима, ♯11.","The fourth mode of melodic minor is also called the acoustic scale. Hold a dominant seventh chord and play Mixolydian over it. Raise 4 to ♯4 to hear Lydian dominant.","El cuarto modo de la escala menor melódica también se llama escala acústica. Mantenga un acorde de séptima de dominante y cambie el cuarto grado del mixolidio por ♯4.","Der vierte Modus der melodischen Molltonleiter heißt auch akustische Tonleiter. Spielen Sie Mixolydisch über einem Dominantseptakkord und ändern Sie nur 4 zu ♯4."]},
  {"id":"mixolydian-flat6","group":"melodic","aliases":"мелодический мажор melodic major mixolydian flat 6","formula":"1 2 3 4 5 ♭6 ♭7","title":["Миксолидийский ♭6","Mixolydian ♭6","Mixolidio ♭6","Mixolydisch ♭6"],"feature":["Мажорная терция, пониженные ступени 6 и 7","Major third, lowered sixth and seventh degrees","Tercera mayor, sexto y séptimo grados rebajados","Große Terz, erniedrigte sechste und siebte Stufe"],"explanation":["Пятый лад восходящего мелодического минора. От натурального мажора отличается пониженными VI и VII ступенями. Такой же набор звуков у нисходящего мелодического мажора.\nСравните этот лад с эолийским от той же тоники. Меняется только терция. Сыграйте I–iv–I.","The fifth mode of melodic minor differs from Aeolian only in its major third. Play I–iv–I.","El quinto modo de la menor melódica se distingue del eólico solo por la tercera mayor. Toque I–iv–I.","Der fünfte Modus der melodischen Molltonleiter unterscheidet sich von Äolisch nur durch die große Terz. Spielen Sie I–iv–I."]},
  {"id":"locrian-natural2","group":"melodic","aliases":"locrian natural 2 locrian ♮2 locrian ♯2","formula":"1 2 ♭3 4 ♭5 ♭6 ♭7","title":["Локрийский с большой секундой","Locrian ♮2","Locrio ♮2","Lokrisch ♮2"],"feature":["Локрийский с натуральной 2-й ступенью","Locrian with a major second","Locrio con segunda mayor","Lokrisch mit großer Sekunde"],"explanation":["Шестой лад мелодического минора. В локрийском ладу II ступень понижена. Здесь она такая же, как в натуральном миноре, а V ступень остаётся пониженной.\n\nНад m7♭5 сравните 1–♭2–3 и 1–2–3.","The sixth mode of melodic minor differs from Locrian by one note. Over a half-diminished seventh chord, play 1–♭2–3, then 1–2–3.","El sexto modo de la menor melódica eleva el segundo grado respecto al locrio. Compare ♭2 y 2 sobre un acorde m7♭5.","Im sechsten Modus der melodischen Molltonleiter liegt die zweite Stufe einen Halbton höher als in Lokrisch. Vergleichen Sie ♭2 und 2 über einem m7♭5-Akkord."],"minor":true},
  {"id":"altered","group":"melodic","aliases":"altered superlocrian diminished whole tone","formula":"1 ♭2 ♭3 ♭4 ♭5 ♭6 ♭7","title":["Альтерированный / суперлокрийский","Altered scale / Super Locrian","Escala alterada / superlocrio","Alterierte Skala / Superlokrisch"],"feature":["Все ступени, кроме 1-й, понижены","All degrees lowered except the first","Todos los grados rebajados salvo el primero","Alle Stufen außer dem Grundton gegenüber Dur erniedrigt"],"explanation":["В седьмом ладу мелодического минора каждая ступень записана своей буквой. В аккордовой записи те же звуки получают другие имена.\n\nНапример, в альтерированном ладу от до нота фа-бемоль звучит на рояле как ми, большая терция C7. Ми-бемоль можно записать как ре-диез, увеличенную нону C7(♯9).","In the seventh mode of melodic minor, ♭4 shares a piano key with the major third. Over a dominant seventh chord, ♭2 sounds as ♭9 and ♭3 as ♯9.","En el séptimo modo de la escala menor melódica, ♭4 suena como una tercera mayor. Sobre un acorde de séptima de dominante, ♭2 y ♭3 se oyen como ♭9 y ♯9.","Im siebten Modus der melodischen Molltonleiter klingt ♭4 wie die große Terz. Hören Sie ♭2 und ♭3 über einem Dominantseptakkord als ♭9 und ♯9."]},
  {"id":"locrian-natural6","group":"harmonic","aliases":"locrian natural 6 locrian ♮6","formula":"1 ♭2 ♭3 4 ♭5 6 ♭7","title":["Локрийский с большой секстой","Locrian with a major sixth","Locrio con sexta mayor","Lokrisch mit großer Sexte"],"feature":["Уменьшённая квинта и большая секста","Diminished fifth and major sixth","Quinta disminuida y sexta mayor","Verminderte Quinte und große Sexte"],"explanation":["Начните гармонический минор со II ступени. Получится локрийский лад с большой секстой над тоникой.\n\nВ локрийском ладу от ля сыграйте ре–ми♭–фа–соль. Замените фа на фа♯. Между ми♭ и фа♯ прозвучит увеличенная секунда.","The second mode of harmonic minor raises the sixth of Locrian. Compare 4–♭5–♯6–7 with 4–♭5–6–7.","El segundo modo de la menor armónica eleva el sexto grado del locrio. Compare 4–♭5–♯6–7 con 4–♭5–6–7.","Im zweiten Modus der harmonischen Molltonleiter ist die sechste Stufe gegenüber Lokrisch erhöht. Vergleichen Sie 4–♭5–♯6–7 mit 4–♭5–6–7."],"minor":true},
  {"id":"ionian-sharp5","group":"harmonic","aliases":"ionian augmented ionian sharp 5","formula":"1 2 3 4 ♯5 6 7","title":["Ионийский ♯5","Ionian ♯5","Jónico ♯5","Ionisch ♯5"],"feature":["Мажор с увеличенной квинтой","Major with an augmented fifth","Mayor con quinta aumentada","Dur mit übermäßiger Quinte"],"explanation":["В третьем ладу гармонического минора на тонике строится увеличенное трезвучие. IV ступень остаётся такой же, как в натуральном мажоре.\n\nСопоставьте ми–фа–соль♯ и ми–фа♯–соль♯. Во втором случае получится фрагмент лидийского увеличенного лада от до.","The third mode of harmonic minor keeps the fourth degree natural. Compare 3–4–♯5 with 3–♯4–♯5 in Lydian augmented.","El tercer modo de la escala menor armónica conserva la cuarta justa. Compare su giro 3–4–♯5 con el giro 3–♯4–♯5 del lidio aumentado.","Der dritte Modus der harmonischen Molltonleiter hat eine reine Quarte. Vergleichen Sie 3–4–♯5 mit der Folge 3–♯4–♯5 in Lydisch übermäßig."]},
  {"id":"dorian-sharp4","group":"harmonic","aliases":"украинский дорийский украинский минор romanian minor ukrainian dorian","formula":"1 2 ♭3 ♯4 5 6 ♭7","title":["Дорийский ♯4","Dorian ♯4","Dórico ♯4","Dorisch ♯4"],"feature":["Минорная терция и увеличенная кварта","Minor third and augmented fourth","Tercera menor y cuarta aumentada","Kleine Terz und übermäßige Quarte"],"explanation":["Четвёртый лад гармонического минора называют также украинским дорийским. По сравнению с натуральным минором повышены IV и VI ступени.\n\nСыграйте 3–♯4–5 и 5–♯6–7. Сравните с венгерским минором, где повышены IV и VII ступени.","The fourth mode of harmonic minor is also called Ukrainian Dorian. Raise 4 in Dorian and play 3–♯4–5.","El cuarto modo de la menor armónica también se llama dórico ucraniano. Eleve el cuarto grado del dórico y toque 3–♯4–5.","Der vierte Modus der harmonischen Molltonleiter heißt auch Ukrainisch-Dorisch. Erhöhen Sie in Dorisch die vierte Stufe und spielen Sie 3–♯4–5."],"minor":true},
  {"id":"phrygian-dominant","group":"harmonic","aliases":"фригийская доминанта phrygian dominant freygish фрейгиш хиджаз hijaz","formula":"1 ♭2 3 4 5 ♭6 ♭7","title":["Фригийский доминантовый","Phrygian dominant","Frigio dominante","Phrygisch-Dominant"],"feature":["Пониженная 2-я ступень и большая терция","Lowered second degree and major third","Segundo grado rebajado y tercera mayor","Erniedrigte zweite Stufe und große Terz"],"explanation":["Сыграйте гармонический минор с V ступени. Между вторым и третьим звуками вы услышите увеличенную секунду. Такой нижний тетрахорд напоминает хиджаз. У макама хиджаз есть и свои правила интонирования и развития мелодии.\n\nДержите в басу до. Сыграйте до–ре♭–ми–фа, затем замените ми на ми♭. Так звучит начало фригийского лада.","The fifth mode of harmonic minor has a major third. Hold the tonic, play 1–♭2–3–4 and lower the third to hear Phrygian.","El quinto modo de la menor armónica tiene una tercera mayor. Mantenga la tónica, toque 1–♭2–3–4 y rebaje la tercera para oír el frigio.","Der fünfte Modus der harmonischen Molltonleiter hat eine große Terz. Halten Sie den Grundton, spielen Sie 1–♭2–3–4 und erniedrigen Sie die Terz für Phrygisch."]},
  {"id":"lydian-sharp2","group":"harmonic","aliases":"lydian sharp 2","formula":"1 ♯2 3 ♯4 5 6 7","title":["Лидийский ♯2","Lydian ♯2","Lidio ♯2","Lydisch ♯2"],"feature":["Повышенные ступени 2 и 4","Raised second and fourth degrees","Segundo y cuarto grados elevados","Erhöhte zweite und vierte Stufe"],"explanation":["В шестом ладу гармонического минора повышены II и IV ступени по сравнению с натуральным мажором. Над тоникой до это ре-диез и фа-диез. Ре-диез занимает ту же клавишу, что и ми-бемоль, и ведёт к ми.\n\nУдерживайте мажорное трезвучие и сравните 1–2–3 с 1–♯2–3.","In the sixth mode of harmonic minor, ♯2 shares a piano key with ♭3. Compare 1–2–3 and 1–♯2–3 over a major triad.","En el sexto modo de la escala menor armónica, ♯2 se toca en la misma tecla que ♭3. Sobre una tríada mayor, compare 1–2–3 con 1–♯2–3.","Die übermäßige Sekunde ♯2 liegt auf dem Klavier auf derselben Taste wie die kleine Terz ♭3. Vergleichen Sie 1–2–3 und 1–♯2–3 über einem Durdreiklang."]},
  {"id":"ultralocrian","group":"harmonic","aliases":"ultralocrian superlocrian double flat 7","formula":"1 ♭2 ♭3 ♭4 ♭5 ♭6 ♭♭7","title":["Ультралокрийский","Ultra Locrian","Ultralocrio","Ultralokrisch"],"feature":["Уменьшённая септима","Diminished seventh","Séptima disminuida","Verminderte Septime"],"explanation":["В седьмом ладу гармонического минора VII ступень на полтона ниже, чем в суперлокрийском. Между тоникой и ♭♭7 образуется уменьшённая септима.\n\nИз звуков 1–♭3–♭5–♭♭7 складывается уменьшённый септаккорд.","The seventh mode of harmonic minor lowers the seventh of Super Locrian by another half step. Play the diminished seventh chord 1–♭3–♭5–♭♭7.","El séptimo modo de la menor armónica rebaja otro semitono el séptimo grado del superlocrio. Toque el acorde de séptima disminuida 1–♭3–♭5–♭♭7.","Im siebten Modus der harmonischen Molltonleiter liegt die siebte Stufe einen Halbton tiefer als in Superlokrisch. Spielen Sie den verminderten Septakkord 1–♭3–♭5–♭♭7."]},
  {"id":"major-pentatonic","group":"pentatonic","aliases":"major pentatonic","formula":"1 2 3 5 6","title":["Мажорная пентатоника","Major pentatonic","Pentatónica mayor","Durpentatonik"],"feature":["Мажор без ступеней 4 и 7","Major without degrees 4 and 7","Mayor sin los grados 4 y 7","Dur ohne vierte und siebte Stufe"],"explanation":["В мажорной пентатонике пропущены IV и VII ступени натурального мажора. Оба полутона исчезают.\n\nОт до получаются до–ре–ми–соль–ля. Найдите два шага на малую терцию, включая переход через границу октавы.","These five notes have no half steps between them. Play 1–2–3–5–6, then restore 4 and 7 for the major scale.","Entre estas cinco notas no hay semitonos. Toque 1–2–3–5–6 y añada 4 y 7 para obtener la escala mayor.","Diese fünf Töne enthalten keine Halbtonschritte. Spielen Sie 1–2–3–5–6 und ergänzen Sie 4 und 7 zur Durtonleiter."]},
  {"id":"minor-pentatonic","group":"pentatonic","aliases":"minor pentatonic","formula":"1 ♭3 4 5 ♭7","title":["Минорная пентатоника","Minor pentatonic","Pentatónica menor","Mollpentatonik"],"feature":["Минор без ступеней 2 и 6","Natural minor without 2 and ♭6","Menor natural sin el segundo ni el sexto grado","Moll ohne zweite und sechste Stufe"],"explanation":["В минорной пентатонике пропущены II и VI ступени натурального минора. Соседние звуки отстоят друг от друга на целый тон или на малую терцию.\n\nСыграйте ля–до–ре–ми–соль–ля. Те же пять звуков входят в до-мажорную пентатонику. Смените ля в басу на до и закончите мелодию на до.","This is the fifth mode of the major pentatonic scale. Add 2 and 6 to hear natural minor.","Es el quinto modo de la pentatónica mayor. Añada 2 y 6 para oír la escala menor natural.","Dies ist der fünfte Modus der Durpentatonik. Ergänzen Sie 2 und 6 für natürliches Moll."],"minor":true},
  {"id":"suspended-pentatonic","group":"pentatonic","aliases":"suspended pentatonic египетская","formula":"1 2 4 5 ♭7","title":["Бестерцовая пентатоника","Suspended pentatonic","Pentatónica suspendida","Pentatonik ohne Terz"],"feature":["Без терции; секунда и кварта","Second and fourth, no third","Segunda y cuarta, sin tercera","Sekunde und Quarte, keine Terz"],"explanation":["Если начать мажорную пентатонику со второго звука, получится вариант без терции. В англоязычных справочниках его называют suspended pentatonic.\n\nВ басу оставьте тонику и квинту. Затем добавьте то большую, то малую терцию и сравните, как меняется звучание одной и той же мелодии.","The second mode of major pentatonic has no third. Play a short phrase over an open fifth, then add a major or minor third to the accompaniment.","El segundo modo de la pentatónica mayor prescinde de la tercera. Toque unas frases sobre una quinta justa sin tercera.","Im zweiten Modus der Durpentatonik bleibt die Terz offen. Spielen Sie einige Phrasen über einer leeren Quinte."]},
  {"id":"flat6-pentatonic","group":"pentatonic","aliases":"pentatonic flat 6 пентатоника с ♭3 и ♭6 pentatonic with ♭3 and ♭6","formula":"1 ♭3 4 ♭6 ♭7","title":["Пентатоника с малой секстой","Pentatonic with a minor sixth","Pentatónica con sexta menor","Pentatonik mit kleiner Sexte"],"feature":["Минорная модель без квинты","Minor without a fifth","Menor sin quinta","Kleine Sexte anstelle der Quinte"],"explanation":["Начните фа-мажорную пентатонику с ля. Получится ля–до–ре–фа–соль. В сравнении с натуральным ля минором пропущены II и V ступени.\n\nСыграйте ре–ми–соль в обычной минорной пентатонике от ля, затем ре–фа–соль.","Start the F major pentatonic scale on A. The result is A–C–D–F–G, the notes of A natural minor without degrees 2 and 5. Compare D–E–G in A minor pentatonic with D–F–G here.","Empiece la pentatónica de fa mayor en la. Se obtiene la–do–re–fa–sol, que corresponde a la escala de la menor natural sin los grados II y V. Compare re–mi–sol de la pentatónica de la menor con re–fa–sol.","Beginnen Sie die F-Dur-Pentatonik auf A. Es erklingt A–C–D–F–G, also natürliches a-Moll ohne die II. und V. Stufe. Vergleichen Sie D–E–G aus der a-Moll-Pentatonik mit D–F–G."],"minor":true},
  {"id":"fourth-pentatonic","group":"pentatonic","aliases":"ritusen ё yo","formula":"1 2 4 5 6","title":["Пентатоника без терции и септимы","Pentatonic without a third or seventh","Pentatónica sin tercera ni séptima","Pentatonik ohne Terz und Septime"],"feature":["Без терции и септимы","No third or seventh","Sin tercera ni séptima","Ohne Terz und Septime"],"explanation":["Начните до-мажорную пентатонику с четвёртого звука, соль. Получится соль–ля–до–ре–ми. Здесь нет терции, а над тоникой звучит большая секста.\n\nСравните два окончания, ре–ми–соль и ре–фа–соль. Во втором слышна малая септима над соль.","The fourth mode of the major pentatonic scale has 6 where suspended pentatonic has ♭7. Compare 5–6–1 with 5–♭7–1.","El cuarto modo de la pentatónica mayor tiene 6 donde la pentatónica suspendida tiene ♭7. Compare 5–6–1 con 5–♭7–1.","Im vierten Modus der Durpentatonik steht die große Sexte anstelle der kleinen Septime der Folge 1–2–4–5–♭7. Vergleichen Sie 5–6–1 und 5–♭7–1."]},
  {"id":"dominant-pentatonic","group":"pentatonic","aliases":"dominant pentatonic","formula":"1 2 3 5 ♭7","title":["Доминантовая пентатоника","Dominant pentatonic","Pentatónica dominante","Dominantpentatonik"],"feature":["Трезвучие, секунда и малая септима","Major triad, second and minor seventh","Tríada mayor, segunda y séptima menor","Durdreiklang, Sekunde und kleine Septime"],"explanation":["В этом варианте есть все звуки малого мажорного септаккорда 1–3–5–♭7. К ним добавлена II ступень. Над аккордом она может звучать как нона.\n\nВ мажорной пентатонике замените 6 на ♭7.","Replace 6 with ♭7 in major pentatonic. The scale now contains every note of a dominant seventh chord, plus 2.","Esta variante contiene las cuatro notas del acorde de séptima de dominante. Sustituya 6 por ♭7 en la pentatónica mayor.","Diese Variante enthält alle vier Töne eines Dominantseptakkords. Ersetzen Sie in der Durpentatonik 6 durch ♭7."]},
  {"id":"minor6-pentatonic","group":"pentatonic","aliases":"minor sixth pentatonic дорийская пентатоника","formula":"1 ♭3 4 5 6","title":["Минорная пентатоника с большой секстой","Minor sixth pentatonic","Pentatónica menor con sexta mayor","Mollpentatonik mit großer Sexte"],"feature":["Вместо малой септимы — секста","Major sixth in place of the minor seventh","Sexta mayor en lugar de séptima menor","Große Sexte statt kleiner Septime"],"explanation":["В этой пентатонике большую сексту над тоникой слышно особенно ясно. Она придаёт мелодии дорийскую окраску.\n\nНад минорным трезвучием чередуйте 5–♯6–1 и 5–7–1. Во втором случае вы возвращаетесь к обычной минорной пентатонике.","These five notes come from Dorian. Over a minor triad, alternate 5–♯6–1 and 5–7–1.","Estas cinco notas proceden del modo dórico. Alterne 5–♯6–1 y 5–7–1 sobre una tríada menor.","Diese fünf Töne stammen aus Dorisch. Wechseln Sie über einem Molldreiklang zwischen 5–♯6–1 und 5–7–1."],"minor":true},
  {"id":"minor-blues","group":"blues","aliases":"minor blues блюзовая гамма","formula":"1 ♭3 4 ♭5 5 ♭7","title":["Минорный блюзовый звукоряд","Minor blues scale","Escala de blues menor","Mollbluestonleiter"],"feature":["Пентатоника с добавленной ♭5","Minor pentatonic plus ♭5","Pentatónica menor con ♭5 añadida","Mollpentatonik mit zusätzlicher ♭5"],"explanation":["В минорной пентатонике между IV и V ступенями можно вставить ещё один звук. В ля миноре получится ре–ми♭–ми.\n\nСыграйте этот ход вверх и вниз, затем пропустите ми♭. На фортепиано слышны два отдельных полутона. Голосом ту же фразу можно спеть с плавным изменением высоты.","This piano version adds ♭5 to minor pentatonic. In 4–♭5–5 it connects two notes a whole step apart. Play the line in both directions, then leave out ♭5.","En el piano, ♭5 puede servir de nota de paso entre 4 y 5. Toque 4–♭5–5 en ambos sentidos y después vuelva a la pentatónica menor.","In der Klavierfassung kommt zur Mollpentatonik ein Durchgangston hinzu. Spielen Sie 4–♭5–5 aufwärts und abwärts, dann lassen Sie ♭5 weg."],"minor":true},
  {"id":"major-blues","group":"blues","aliases":"major blues","formula":"1 2 ♭3 3 5 6","title":["Мажорный блюзовый звукоряд","Major blues scale","Escala de blues mayor","Durbluestonleiter"],"feature":["Мажорная пентатоника плюс ♭3","Major pentatonic plus ♭3","Pentatónica mayor con ♭3 añadida","Durpentatonik mit zusätzlicher ♭3"],"explanation":["Малая и большая терции здесь стоят рядом. В мелодии от до ми-бемоль часто ведёт к ми.\n\nСыграйте 2–♭3–3, затем 5–6–1. Сравните с минорной блюзовой гаммой от той же тоники.","Both thirds appear in the melody. Play 2–♭3–3 followed by 5–6–1, then compare with minor blues on the same tonic.","En la melodía aparecen las dos terceras. Toque 2–♭3–3 y después 5–6–1, y compare con el blues menor sobre la misma tónica.","Die Melodie enthält die kleine und die große Terz. Spielen Sie 2–♭3–3 und 5–6–1. Vergleichen Sie beide Wendungen mit der Mollbluestonleiter auf demselben Grundton."]},
  {"id":"bebop-dominant","group":"blues","aliases":"bebop dominant","formula":"1 2 3 4 5 6 ♭7 7","title":["Доминантовый бибоповый","Dominant bebop scale","Escala bebop dominante","Dominant-Bebopskala"],"feature":["Дополнительная ступень между ♭7 и 1","Passing tone between ♭7 and 1","Nota de paso entre ♭7 y 1","Durchgangston zwischen ♭7 und 1"],"explanation":["Между ♭7 и тоникой в миксолидийский звукоряд добавлена VII ступень мажора. Она часто служит хроматическим проходящим звуком.\n\nНачните с верхней тоники на сильной доле и спускайтесь ровными восьмыми. На доли придутся 1, ♭7, 5 и 3, все звуки доминантсептаккорда.","The extra note between ♭7 and 1 fills a whole step in Mixolydian. Start on 1 on a downbeat and descend in eighth notes. The notes of the dominant seventh chord fall on the beats.","Se añade una nota de paso cromática al mixolidio. Descienda desde la tónica en corcheas regulares y observe qué notas del acorde caen en los pulsos.","Ein chromatischer Durchgangston ergänzt Mixolydisch. Spielen Sie vom Grundton aus in gleichmäßigen Achteln abwärts und achten Sie auf die Akkordtöne auf den Zählzeiten."]},
  {"id":"bebop-major","group":"blues","aliases":"bebop major","formula":"1 2 3 4 5 ♯5 6 7","title":["Мажорный бибоповый","Major bebop scale","Escala bebop mayor","Dur-Bebopskala"],"feature":["Проходящий тон между 5 и 6","Passing tone between 5 and 6","Nota de paso entre 5 y 6","Durchgangston zwischen 5 und 6"],"explanation":["Между V и VI ступенями натурального мажора добавлена ещё одна нота. В восходящем ходе её удобно записать как ♯5, в нисходящем здесь стоит ♭6.\n\nСыграйте 5–♯5–6 и 6–♭6–5, а затем пройдите вверх от тоники ровными восьмыми. Какие звуки попали на доли?","The passing note between 5 and 6 is written as ♯5 going up and ♭6 coming down. Start on 1 on a downbeat and play the scale in eighth notes. Which notes of a major sixth chord land on the beat?","La escala mayor incorpora una nota de paso cromática. Toque 5–♯5–6 y 6–♭6–5, y después la escala completa en corcheas.","Ein chromatischer Durchgangston ergänzt die Durtonleiter. Spielen Sie 5–♯5–6 und 6–♭6–5, dann die ganze Tonleiter in Achteln."],"descending":"1 2 3 4 5 ♭6 6 7"},
  {"id":"whole-tone","group":"symmetric","aliases":"whole tone","formula":"1 2 3 ♯4 ♯5 ♭7","title":["Целотоновый","Whole-tone scale","Escala de tonos enteros","Ganztonleiter"],"feature":["Шесть равных тонов","Six equal whole steps","Seis tonos enteros","Sechs Ganztonschritte"],"explanation":["Здесь каждый шаг равен целому тону. Если брать звуки через один, получаются два увеличенных трезвучия.\n\nОт до это до–ми–соль-диез и ре–фа-диез–ля-диез. Последняя нота совпадает на клавиатуре с си-бемолем.","Taking alternate notes gives two augmented triads on the piano. Play 1–3–♯5, then 2–♯4–♭7. The second triad spells its top note as ♯6 when written in thirds.","Recorra la escala saltándose una nota cada vez. Si empieza en 1 oirá la tríada aumentada 1–3–♯5. Si empieza en 2 oirá 2–♯4–♭7, donde ♭7 suena como ♯6.","Spielen Sie zunächst nur jeden zweiten Ton der Skala. So hören Sie zwei übermäßige Dreiklänge, 1–3–♯5 und 2–♯4–♭7. Beim zweiten klingt ♭7 wie ♯6."]},
  {"id":"diminished-whole-half","group":"symmetric","aliases":"octatonic diminished whole half тон полутон","formula":"1 2 ♭3 4 ♭5 ♭6 6 7","title":["Уменьшённый: тон–полутон","Whole–half diminished scale","Disminuida de tono y semitono","Ganzton-Halbton-Skala"],"feature":["Восемь звуков; сначала тон","Eight notes, starting with a whole step","Ocho notas, empieza con un tono","Acht Töne, Beginn mit einem Ganzton"],"explanation":["Тон и полутон чередуются. В октаве восемь звуков, поэтому в этой записи два из них используют одну букву.\n\nСыграйте 1–♭3–♭5–6. Чтобы записать их как уменьшённый септаккорд, обозначьте верхний звук как ♭♭7.","Whole steps alternate with half steps. Play 1–♭3–♭5–6 on the piano. These keys give a fully diminished seventh chord, in which 6 is respelled ♭♭7.","Alterne tonos y semitonos. En el piano, 1–♭3–♭5–6 suena como un acorde de séptima disminuida. Al escribir el acorde por terceras, el 6 se convierte en ♭♭7.","Wechseln Sie zwischen Ganz- und Halbtonschritten. Spielen Sie 1–♭3–♭5–6 und hören Sie den verminderten Septakkord, dessen Septime man als ♭♭7 schreibt."]},
  {"id":"diminished-half-whole","group":"symmetric","aliases":"octatonic diminished half whole полутон тон","formula":"1 ♭2 ♭3 3 ♯4 5 6 ♭7","title":["Уменьшённый: полутон–тон","Half–whole diminished scale","Disminuida de semitono y tono","Halbton-Ganzton-Skala"],"feature":["Восемь звуков; сначала полутон","Eight notes, starting with a half step","Ocho notas, empieza con un semitono","Acht Töne, Beginn mit einem Halbton"],"explanation":["Если начать чередование с полутона, в звукоряд войдут все четыре звука малого мажорного септаккорда 1–3–5–♭7.\n\nНад C7 сыграйте до–ре-бемоль–ми-бемоль–ми, затем фа-диез–соль. На каких звуках мелодия совпадает с аккордом?","This octatonic scale contains 1–3–5–♭7. Over that chord, play 1–♭2–♭3–3 followed by ♯4–5.","Esta escala octatónica contiene 1–3–5–♭7. Sobre ese acorde toque 1–♭2–♭3–3 y después ♯4–5.","Diese achttönige Skala enthält 1–3–5–♭7. Spielen Sie über diesem Akkord 1–♭2–♭3–3 und dann ♯4–5."]},
  {"id":"augmented-scale","group":"symmetric","aliases":"augmented hexatonic","formula":"1 ♭3 3 5 ♯5 7","title":["Увеличенный шестизвучный","Augmented hexatonic scale","Escala aumentada hexatónica","Übermäßige Sechstonleiter"],"feature":["Три полутона и один полутон","Three semitones, then one","Alternancia de tres semitonos y uno","Drei Halbtöne und ein Halbton im Wechsel"],"explanation":["В этом звукоряде чередуются шаги в три полутона и в один полутон. Если брать звуки через один, получатся два увеличенных трезвучия.\n\nСыграйте 1–3–♯5, затем ♭3–5–7. От до это до–ми–соль-диез и ми-бемоль–соль–си.","The scale alternates three semitones with one. Play every other note to hear two augmented triads, 1–3–♯5 and ♭3–5–7.","La escala alterna saltos de tres semitonos y de uno. Al tocar una nota de cada dos se forman dos tríadas aumentadas, 1–3–♯5 y ♭3–5–7.","Drei Halbtöne und ein Halbton wechseln sich ab. Spielen Sie jeden zweiten Ton. So entstehen zwei übermäßige Dreiklänge, 1–3–♯5 und ♭3–5–7."]},
  {"id":"chromatic","group":"symmetric","aliases":"chromatic хроматическая гамма","formula":"1 ♯1 2 ♯2 3 4 ♯4 5 ♯5 6 ♭7 7","title":["Хроматический звукоряд","Chromatic scale","Escala cromática","Chromatische Tonleiter"],"feature":["Все двенадцать высот в октаве","All twelve pitches in the octave","Los doce sonidos de la octava","Alle zwölf Töne der Oktave"],"explanation":["Здесь показана учебная запись хроматической гаммы в мажоре. При движении вверх между VI и VII ступенями пишут пониженную VII. При движении вниз между V и IV — повышенную IV.\n\nСыграйте 6–♭7–7–1 вверх и 5–♯4–4–3 вниз. Все соседние звуки отстоят друг от друга на полутон.","This exercise uses the classical major-key spelling of the chromatic scale. Ascend through 6–♭7–7–1 and descend through 5–♯4–4–3. Each step is a semitone.","El ejercicio muestra una escritura clásica de la escala cromática en modo mayor. Suba por 6–♭7–7–1 y baje por 5–♯4–4–3. Cada paso es de un semitono.","Hier steht die chromatische Tonleiter in einer klassischen Dur-Schreibweise. Spielen Sie aufwärts 6–♭7–7–1 und abwärts 5–♯4–4–3. Alle Schritte sind Halbtonschritte."],"descending":"1 ♭2 2 ♭3 3 4 ♯4 5 ♭6 6 ♭7 7"},
  {"id":"double-harmonic","group":"world","aliases":"double harmonic byzantine византийский двойной гармонический","formula":"1 ♭2 3 4 5 ♭6 7","title":["Дважды гармонический мажор","Double harmonic major","Mayor doble armónica","Doppelharmonisches Dur"],"feature":["Две увеличенные секунды","Two augmented seconds","Dos segundas aumentadas","Zwei übermäßige Sekunden"],"explanation":["В дважды гармоническом мажоре понижены II и VI ступени. Возникают две увеличенные секунды, ♭2–3 и ♭6–7. В англоязычных справочниках встречается название Byzantine.\nСравните верхний тетрахорд 5–♭6–7–1 с фригийским доминантовым 5–♭6–♭7–1.","The lowered second and sixth contrast with the leading tone. Compare 5–♭6–7–1 with 5–♭6–♭7–1 in Phrygian dominant.","La escala combina los grados ♭2 y ♭6 con la sensible. Compare 5–♭6–7–1 con el giro 5–♭6–♭7–1 del frigio dominante.","Zur erniedrigten zweiten und sechsten Stufe kommt der Leitton. Vergleichen Sie 5–♭6–7–1 mit der phrygisch-dominanten Wendung 5–♭6–♭7–1."]},
  {"id":"hungarian-minor","group":"world","aliases":"hungarian minor double harmonic minor венгерский лад дважды гармонический минор","formula":"1 2 ♭3 ♯4 5 ♭6 7","title":["Венгерский минор","Hungarian minor","Menor húngara","Ungarisch Moll"],"feature":["Повышенные IV и VII ступени","Raised fourth and seventh","Cuarto y séptimo grados elevados","Erhöhte vierte und siebte Stufe"],"explanation":["В венгерском, или дважды гармоническом, миноре повышены IV и VII ступени натурального минора. VI остаётся без изменения.\n\nСыграйте 3–♯4–5 и 6–♯7–1. В каждом обороте за увеличенной секундой следует полутон. Верните IV ступень на место, и получится гармонический минор.","Hungarian minor, also called double harmonic minor, raises the fourth and seventh of natural minor. The sixth stays unchanged.\n\nPlay 3–♯4–5 and 6–♯7–1. Each augmented second is followed by a half step. Restore the fourth to hear harmonic minor.","La escala menor húngara, también llamada menor doble armónica, eleva los grados cuarto y séptimo de la menor natural. El sexto se mantiene.\n\nToque 3–♯4–5 y 6–♯7–1. A cada segunda aumentada le sigue un semitono. Restituya el cuarto grado para obtener la menor armónica.","In Ungarisch Moll, auch doppelharmonisches Moll genannt, sind gegenüber natürlichem Moll die vierte und siebte Stufe erhöht. Die sechste Stufe bleibt unverändert.\n\nSpielen Sie 3–♯4–5 und 6–♯7–1. Auf jede übermäßige Sekunde folgt ein Halbton. Nehmen Sie die Erhöhung der vierten Stufe zurück, entsteht harmonisches Moll."],"minor":true},
  {"id":"hirajoshi","group":"world","aliases":"hirajoshi хирайоши hirajōshi японская","formula":"1 2 ♭3 5 ♭6","title":["Хирадзёси","Hirajōshi","Hirajōshi","Hirajōshi"],"feature":["Пентатоника с двумя полутонами","Pentatonic with two half steps","Pentatónica con dos semitonos","Pentatonik mit zwei Halbtonschritten"],"explanation":["В западных справочниках название Hirajōshi часто относят к этому пятизвучному ряду. Это фортепианная модель, которая передаёт лишь часть особенностей японской музыкальной традиции.\nОт до сыграйте до–ре–ми♭–соль–ля♭. Здесь два полутона, ре–ми♭ и соль–ля♭. Для сравнения сыграйте минорную пентатонику до–ми♭–фа–соль–си♭.","This piano adaptation has two half steps, D–E♭ and G–A♭ in the scale C–D–E♭–G–A♭. Compare with C minor pentatonic, C–E♭–F–G–B♭.","En esta adaptación para piano, do–re–mi♭–sol–la♭ contiene dos semitonos, re–mi♭ y sol–la♭. Compare con la pentatónica menor de do, do–mi♭–fa–sol–si♭.","In dieser Klavierfassung mit C–D–Es–G–As gibt es zwei Halbtonschritte, D–Es und G–As. Vergleichen Sie das mit der c-Moll-Pentatonik C–Es–F–G–B."]},
  {"id":"insen","group":"world","aliases":"in sen insen японская","formula":"1 ♭2 4 5 ♭7","title":["Ин-сэн","In-sen","In-sen","In-sen"],"feature":["Пониженная 2-я ступень, без терции","Lowered second degree, no third","Segundo grado rebajado, sin tercera","Erniedrigte zweite Stufe, keine Terz"],"explanation":["Под названием In-sen в западных сборниках можно встретить несколько вариантов записи. Здесь от до звучат до–ре-бемоль–фа–соль–си-бемоль.\n\nВ бестерцовой пентатонике понизьте II ступень на полутон. Остальные ноты совпадут.","In this piano version of In-sen, the second is a half step above the tonic. Compare it with the whole step in suspended pentatonic.","Esta es una de las formulaciones habituales de In-sen. Rebaje solo el segundo grado de la pentatónica suspendida para oírla.","Dies ist eine verbreitete Fassung von In-sen. Erniedrigen Sie in der Pentatonik 1–2–4–5–♭7 nur die zweite Stufe."]},
  {"id":"iwato","group":"world","aliases":"iwato японская","formula":"1 ♭2 4 ♭5 ♭7","title":["Ивато","Iwato","Iwato","Iwato"],"feature":["Пониженные ступени 2 и 5, без терции","Lowered second and fifth degrees, no third","Segundo y quinto grados rebajados, sin tercera","Erniedrigte zweite und fünfte Stufe, keine Terz"],"explanation":["Звукоряд ивато связан с хирадзёси. Чтобы получить его от до, сыграйте до–ре♭–фа–соль♭–си♭. Между до и соль♭ звучит уменьшённая квинта.\n\nПоднимите соль♭ на полтона. Остальные звуки оставьте на месте и сравните результат с ин-сэн.","This piano version of Iwato belongs to the Hirajōshi family. In the In-sen scale, lower 5 to ♭5 and listen to the tritone above the tonic.","Esta adaptación para piano pertenece a la familia de Hirajōshi. Rebaje solo la quinta de In-sen para oír Iwato.","Diese Klavierfassung gehört zur Hirajōshi-Familie. Erniedrigen Sie in In-sen nur die fünfte Stufe, um Iwato zu hören."]},
  {"id":"hamsadhwani","group":"world","aliases":"hamsadhwani hamsadhvani рага индийская","formula":"1 2 3 5 7","title":["Хамсадхвани — звукоряд","Hamsadhwani scale","Escala de Hamsadhwani","Hamsadhwani-Tonleiter"],"feature":["Пентатоника с большой септимой","Pentatonic with a major seventh","Pentatónica con séptima mayor","Pentatonik mit großer Septime"],"explanation":["Здесь приведён звукоряд раги Hamsadhwani в переложении для фортепиано. Для исполнения самой раги важны также характерные мелодические обороты, опорные звуки и орнаментика.\n\nСравните этот звукоряд с мажорной пентатоникой, заменив VI ступень на VII.","Replace 6 with 7 in major pentatonic to get the notes of Hamsadhwani on the piano. The raga also has characteristic melodic phrases and ornaments.","El ejemplo para piano muestra las notas del raga, que también tiene giros melódicos y ornamentos propios. Cambie 6 por 7 en la pentatónica mayor.","Das Klavierbeispiel zeigt die Töne des Ragas, zu dem auch eigene Melodiewendungen und Verzierungen gehören. Ersetzen Sie in der Durpentatonik 6 durch 7."]},
];

const chordGroups = [
  {"id":"triads","title":["Трезвучия","Triads","Tríadas","Dreiklänge"],"summary":["Четыре вида трезвучий и их обращения.","Four types of triad and their inversions.","Cuatro tipos de tríada y sus inversiones.","Vier Dreiklangsarten und ihre Umkehrungen."]},
  {"id":"sevenths","title":["Септаккорды","Seventh chords","Acordes de séptima","Septakkorde"],"summary":["Трезвучие и септима. Качество созвучия не определяет его функцию вне контекста.","A triad with a seventh above its root. The same type of seventh chord can serve different functions.","Una tríada y una séptima. El contexto determina la función armónica.","Ein Dreiklang mit Septime. Die harmonische Funktion hängt vom Kontext ab."]},
  {"id":"added","title":["Добавленные тоны","Added tones","Notas añadidas","Zusatztöne"],"summary":["add сохраняет терцию. Добавленная секста и нона сами по себе не подразумевают септиму.","An add chord keeps its third. Adding a sixth or ninth does not imply a seventh.","Los acordes con el sufijo add conservan la tercera. Añadir una sexta o una novena a la tríada no implica añadir también la séptima.","Bei add bleibt die Terz erhalten. Eine hinzugefügte Sexte oder None setzt keine Septime voraus."]},
  {"id":"sus","title":["Sus и квинтовые созвучия","Suspended and power chords","Acordes suspendidos y de quinta","Sus- und Quintklänge"],"summary":["В sus терция заменена секундой или квартой; в квинтовом созвучии её нет.","In a sus chord the second or fourth replaces the third. A power chord has no third.","En los acordes sus, la segunda o la cuarta sustituye a la tercera. El acorde de quinta no tiene tercera.","Bei sus ersetzt die Sekunde oder Quarte die Terz. Im Quintklang fehlt die Terz."]},
  {"id":"ninths","title":["Нонаккорды","Ninth chords","Acordes de novena","Nonenakkorde"],"summary":["Пять терцово расположенных звуков: трезвучие, септима и нона.","Stack one more third above a seventh chord to reach the ninth.","El acorde completo se forma al superponer terceras hasta la novena.","Fünf Töne in Terzschichtung ergeben einen Dreiklang mit Septime und None."]},
  {"id":"extensions","title":["Ундецимы и терцдецимы","Elevenths and thirteenths","Oncenas y trecenas","Undezimen und Tredezimen"],"summary":["Показан полный теоретический состав. Для игры такие аккорды обычно распределяют между руками и сокращают.","The examples show every chord tone. Pianists often leave out a few notes and split the rest between the hands.","Aquí se muestra el acorde completo. Al piano suelen omitirse algunas notas y repartirse las demás entre ambas manos.","Die Beispiele zeigen den vollständigen Aufbau. Am Klavier lässt man oft Töne aus und verteilt den Rest auf beide Hände."]},
  {"id":"altered","title":["Альтерированные аккорды","Altered chords","Acordes alterados","Alterierte Akkorde"],"summary":["Знак перед числом изменяет интервал от основного тона, а не обязательно требует чёрной клавиши.","A sharp or flat adjusts the interval above the root by a semitone. In F7(♯11), the raised eleventh is B natural.","El bemol o el sostenido delante de una cifra modifica el intervalo que se mide desde la fundamental. La nota alterada puede corresponder a una tecla blanca.","Ein Versetzungszeichen vor der Zahl verändert das Intervall über dem Grundton. Auch eine weiße Taste kann den veränderten Ton ergeben."]},
];

const chords = [
  {"id":"major","group":"triads","aliases":"maj","formula":"1 3 5","suffix":"","title":["Мажорное трезвучие","Major triad","Tríada mayor","Durdreiklang"],"explanation":["C без суффикса — мажорное трезвучие. Вариант Cmaj означает тот же состав.","C and Cmaj both stand for the major triad C–E–G.","C sin sufijo indica una tríada mayor. Cmaj representa las mismas tres notas.","C ohne Zusatz bezeichnet einen Durdreiklang. Cmaj steht für dieselben drei Töne."]},
  {"id":"minor","group":"triads","aliases":"min / −","formula":"1 ♭3 5","suffix":"m","title":["Минорное трезвучие","Minor triad","Tríada menor","Molldreiklang"],"explanation":["В обозначении Cm буква m указывает на малую терцию. В до миноре трезвучие состоит из до, ми-бемоля и соль.","The m in Cm calls for a minor third. Lower E to E♭ in C–E–G and keep the fifth where it is.","La m indica una tríada menor. En Cm, la tercera es mi♭, un semitono por debajo del mi de C.","Das m steht für die kleine Terz des Dreiklangs. Der Zusatz maj7 bezeichnet eine große Septime."]},
  {"id":"diminished","group":"triads","aliases":"°","formula":"1 ♭3 ♭5","suffix":"dim","title":["Уменьшённое трезвучие","Diminished triad","Tríada disminuida","Verminderter Dreiklang"],"explanation":["Две малые терции дают уменьшённую квинту между крайними звуками. В Cdim это до и соль-бемоль.","Two stacked minor thirds span a diminished fifth.","Dos terceras menores superpuestas forman una quinta disminuida entre las notas extremas.","Zwei übereinandergeschichtete kleine Terzen ergeben eine verminderte Quinte."]},
  {"id":"augmented","group":"triads","aliases":"+","formula":"1 3 ♯5","suffix":"aug","title":["Увеличенное трезвучие","Augmented triad","Tríada aumentada","Übermäßiger Dreiklang"],"explanation":["Две большие терции дают увеличенную квинту между крайними звуками. В Caug это до и соль-диез.","Two stacked major thirds span an augmented fifth. In Caug, G♯ shares a piano key with A♭. The spelling C–E–G♯ shows both thirds.","Dos terceras mayores superpuestas forman una quinta aumentada. Conserve la escritura por terceras aunque dos notas enarmónicas compartan una tecla.","Zwei große Terzen übereinander ergeben eine übermäßige Quinte. Schreiben Sie in C–E–Gis den obersten Ton als As, entsteht im Notenbild eine kleine Sexte über C."]},
  {"id":"seventh","group":"sevenths","aliases":"","formula":"1 3 5 ♭7","suffix":"7","title":["Малый мажорный септаккорд","Dominant seventh","Séptima de dominante","Kleiner Durseptakkord"],"explanation":["К мажорному трезвучию добавлена малая септима. В фа мажоре C7 служит доминантсептаккордом. В блюзе от до тот же C7 может звучать как тоника.","The chord combines a major triad with a minor seventh. G7 acts as V7 in C major. In a blues in G, the same G7 can act as the tonic, I7.","Tríada mayor con séptima menor. V7 cumple la función de dominante. En el blues, I7 tiene la misma estructura y puede conservar la función de tónica.","Ein Durdreiklang mit kleiner Septime. Auf der V. Stufe bildet er den Dominantseptakkord. Im Blues kann I7 bei gleichem Aufbau Tonikafunktion haben."]},
  {"id":"major7","group":"sevenths","aliases":"Δ7","formula":"1 3 5 7","suffix":"maj7","title":["Большой мажорный септаккорд","Major seventh","Acorde mayor con séptima mayor","Großer Durseptakkord"],"explanation":["В C7 над до звучит малая септима си-бемоль. В Cmaj7 она становится большой, си-бекар. Остальные три звука совпадают.","In C7 the seventh is B♭. Raise it to B natural to hear the major seventh in Cmaj7.","El sufijo maj7 indica una séptima mayor. Compare C7 con Cmaj7. Solo cambia la séptima.","Der Zusatz maj7 bezeichnet die große Septime. Vergleichen Sie C7 und Cmaj7. Nur die Septime ändert sich."]},
  {"id":"minor7","group":"sevenths","aliases":"min7 / −7","formula":"1 ♭3 5 ♭7","suffix":"m7","title":["Малый минорный септаккорд","Minor seventh","Acorde menor con séptima menor","Kleiner Mollseptakkord"],"explanation":["К минорному трезвучию добавляется малая септима от основного тона. В Cm7 это си-бемоль. Сравните Cm7 и C7, изменив только терцию.","Add a minor seventh to a minor triad. In Am7 the seventh is G, a whole step below the next A.","La tríada menor lleva una séptima menor. En Am7, sol es la séptima y do es la tercera.","Ein Molldreiklang mit kleiner Septime. Vergleichen Sie Cm7 und C7. Nur die Terz unterscheidet die beiden Akkorde."]},
  {"id":"minorMajor7","group":"sevenths","aliases":"mΔ7","formula":"1 ♭3 5 7","suffix":"m(maj7)","title":["Большой минорный септаккорд","Minor-major seventh","Tríada menor con séptima mayor","Großer Mollseptakkord"],"explanation":["В Am(maj7) буква m указывает на минорное трезвучие ля–до–ми, а maj7 на большую септиму соль-диез.","The m in Am(maj7) gives you a minor triad. The maj7 adds G♯, a major seventh above A. The full chord is A–C–E–G♯.","La m indica una tercera menor y maj7 añade una séptima mayor. Las notas de Am(maj7) son la–do–mi–sol♯.","Das m bezeichnet die kleine Terz, maj7 die große Septime. Am(maj7) besteht aus A–C–E–Gis."]},
  {"id":"halfDiminished7","group":"sevenths","aliases":"ø7","formula":"1 ♭3 ♭5 ♭7","suffix":"m7♭5","title":["Малый септаккорд с уменьшённой квинтой","Half-diminished seventh","Acorde semidisminuido","Halbverminderter Septakkord"],"explanation":["Этот септаккорд называют также полууменьшённым. В Cm7♭5 над уменьшённым трезвучием до–ми♭–соль♭ звучит си♭. Опустите си♭ ещё на полтона, и получится уменьшённый септаккорд.","Lowering the fifth of a minor seventh chord gives a half-diminished seventh. In Bm7♭5, the seventh is A. Lower it too, to A♭, for the fully diminished B°7.","Tríada disminuida con séptima menor. Si baja la séptima otro semitono, obtiene un acorde de séptima disminuida.","Ein verminderter Dreiklang mit kleiner Septime. Senken Sie die Septime um einen weiteren Halbton, entsteht ein verminderter Septakkord."]},
  {"id":"diminished7","group":"sevenths","aliases":"°7","formula":"1 ♭3 ♭5 ♭♭7","suffix":"dim7","title":["Уменьшённый септаккорд","Diminished seventh","Séptima disminuida","Verminderter Septakkord"],"explanation":["Уменьшённый септаккорд состоит из трёх малых терций. В C°7 септима записывается как си-дубль-бемоль (B♭♭). На фортепиано это та же клавиша, что и ля.","Three minor thirds stacked above C give C–E♭–G♭–B♭♭. The seventh shares a piano key with A. Spelling it B♭♭ shows the interval of a diminished seventh above C.","Tres terceras menores superpuestas. La séptima de C°7 es si doble bemol. Se toca en la misma tecla que la, que formaría una sexta mayor sobre do.","Drei kleine Terzen übereinander. Die Septime in C°7 ist das doppelt erniedrigte H (B♭♭). Auf dem Klavier klingt es wie A, das über C eine Sexte wäre."]},
  {"id":"augmented7","group":"sevenths","aliases":"aug7 / +7","formula":"1 3 ♯5 ♭7","suffix":"7(♯5)","title":["Малый увеличенный септаккорд","Dominant seventh with sharp fifth","Tríada aumentada con séptima menor","Übermäßiger Dreiklang mit kleiner Septime"],"explanation":["В C7 поднимите квинту соль на полтона. Внизу получится увеличенное трезвучие до–ми–соль♯. Си♭ останется малой септимой от до.","An augmented triad with a minor seventh. In C7(♯5), raise G to G♯ and leave B♭ in place.","En C7(♯5), la quinta de C7 sube de sol a sol♯. La séptima sigue siendo si♭.","In C7(♯5) steigt die Quinte von G nach Gis. Die kleine Septime B bleibt erhalten."]},
  {"id":"augmentedMajor7","group":"sevenths","aliases":"aug(maj7)","formula":"1 3 ♯5 7","suffix":"maj7(♯5)","title":["Большой увеличенный септаккорд","Augmented major seventh","Tríada aumentada con séptima mayor","Übermäßiger Dreiklang mit großer Septime"],"explanation":["К увеличенному трезвучию добавлена большая септима. Сыграйте до–ми–соль♯–си и опустите си на полтона. С малой септимой получится C7(♯5).","Start with an augmented triad and add a major seventh. Cmaj7(♯5) has B natural, while C7(♯5) has B♭.","En Cmaj7(♯5), la quinta es sol♯ y la séptima es si natural. En C7(♯5), la séptima baja a si♭.","Bei Cmaj7(♯5) kommt zum übermäßigen Dreiklang C–E–Gis die große Septime H hinzu. In C7(♯5) steht stattdessen B."]},
  {"id":"add2","group":"added","aliases":"","formula":"1 2 3 5","suffix":"add2","title":["Мажорное трезвучие с добавленной секундой","Major triad with added second","Tríada mayor con segunda añadida","Durdreiklang mit hinzugefügter Sekunde"],"explanation":["В Cadd2 и Cadd9 входят одни и те же четыре звука. Здесь в Cadd2 нота ре стоит рядом с до и ми, а в Cadd9 перенесена на октаву выше. В обоих случаях терция ми остаётся.","Both add2 and add9 keep the third. In Cadd2 and Cadd9, the extra note is D. The two symbols can suggest different registers for it.","Tanto add2 como add9 conservan la tercera y usan las mismas notas. La diferencia suele estar en la octava en que se coloca la nota añadida.","Bei add2 und add9 bleibt die Terz erhalten. Beide Akkorde haben denselben Tonvorrat. Der Zusatz legt vor allem die Oktavlage des hinzugefügten Tons nahe."]},
  {"id":"add9","group":"added","aliases":"","formula":"1 3 5 9","suffix":"add9","title":["Мажорное трезвучие с добавленной ноной","Major triad with added ninth","Tríada mayor con novena añadida","Durdreiklang mit hinzugefügter None"],"explanation":["В Cadd9 к трезвучию до–ми–соль добавлено ре. В C9 к тем же звукам добавляется ещё и си-бемоль, малая септима аккорда.","Cadd9 adds D to C–E–G. Compare C9, which also includes B♭ as its seventh.","Cadd9 omite la séptima que contiene C9. La novena añadida puede situarse en distintas octavas.","Bei Cadd9 fehlt die Septime von C9. Die hinzugefügte None kann in verschiedenen Oktavlagen stehen."]},
  {"id":"minorAdd9","group":"added","aliases":"madd9","formula":"1 ♭3 5 9","suffix":"m(add9)","title":["Минорное трезвучие с добавленной ноной","Minor triad with added ninth","Tríada menor con novena añadida","Molldreiklang mit hinzugefügter None"],"explanation":["В Cm(add9) к минорному трезвучию добавляется ре, большая нона от до. Если поместить ре рядом с ми-бемолем, между ними прозвучит полутон.","A minor third and a major ninth, with no seventh. In close position the added note and the minor third lie a semitone apart.","Tercera menor y novena mayor, sin séptima. En posición cerrada, la nota añadida y la tercera menor quedan a un semitono de distancia.","Kleine Terz und große None, ohne Septime. In enger Lage liegen der hinzugefügte Ton und die kleine Terz einen Halbton auseinander."]},
  {"id":"add11","group":"added","aliases":"","formula":"1 3 5 11","suffix":"add11","title":["Мажорное трезвучие с добавленной ундецимой","Major triad with added eleventh","Tríada mayor con oncena añadida","Durdreiklang mit hinzugefügter Undezime"],"explanation":["В Cadd11 звучат и терция ми, и ундецима фа. Если перенести фа на октаву вниз и сыграть рядом с ми, получится малая секунда. В Csus4 фа занимает место терции.","In Cadd11 the added F can sit a half step above E. In Csus4, F takes the place of E.","En add11 se conserva la tercera y en sus4 la cuarta ocupa su lugar. Si acerca la oncena justa a la tercera mayor, las separa un semitono.","Bei add11 bleibt die Terz erhalten. Bei sus4 tritt die Quarte an ihre Stelle. In enger Lage stehen E und F in Cadd11 einen Halbton auseinander."]},
  {"id":"minorAdd11","group":"added","aliases":"madd11","formula":"1 ♭3 5 11","suffix":"m(add11)","title":["Минорное трезвучие с добавленной ундецимой","Minor triad with added eleventh","Tríada menor con oncena añadida","Molldreiklang mit hinzugefügter Undezime"],"explanation":["Сыграйте трезвучие до–ми♭–соль и добавьте фа октавой выше. Знак add11 указывает на чистую ундециму. Септима и нона в этот аккорд не входят.","The eleventh is a perfect fourth plus an octave above the root. Cm(add11) adds F to Cm without adding a seventh or a ninth.","Tríada menor con oncena justa, sin séptima ni novena.","Ein Molldreiklang mit reiner Undezime, ohne Septime und None."]},
  {"id":"sixth","group":"added","aliases":"","formula":"1 3 5 6","suffix":"6","title":["Мажорное трезвучие с добавленной секстой","Major sixth chord","Tríada mayor con sexta añadida","Durdreiklang mit hinzugefügter Sexte"],"explanation":["В аккордовом обозначении C6 цифра 6 означает добавленную сексту, ноту ля. В ступеневой записи I6 та же цифра указывает на первое обращение трезвучия. В до мажоре это C/E.","C6 adds a major sixth (A) to C. C/E puts the third in the bass. In Roman numeral notation, I6 means the tonic triad in first inversion.","C6 añade una sexta mayor (la) a C. En C/E, la tercera está en el bajo. En el cifrado con números romanos, I6 indica la primera inversión de la tríada de tónica.","C6 ergänzt den C-Dur-Dreiklang um die große Sexte A. Bei C/E liegt die Terz im Bass. In der Stufenschreibweise bezeichnet I6 den Sextakkord der I. Stufe."]},
  {"id":"minor6","group":"added","aliases":"","formula":"1 ♭3 5 6","suffix":"m6","title":["Минорное трезвучие с добавленной секстой","Minor sixth chord","Tríada menor con sexta añadida","Molldreiklang mit hinzugefügter Sexte"],"explanation":["В Cm6 к трезвучию до–ми-бемоль–соль добавлена большая секста ля. Для малой сексты используют знак ♭6.","Cm6 adds A to Cm. The sixth is major. A minor sixth would be marked ♭6.","Cm6 añade la nota la a Cm. La sexta es mayor. Una sexta menor se indica con ♭6.","Bei Cm6 kommt zu Cm der Ton A hinzu. Die Sexte ist groß. Für eine kleine Sexte schreibt man ♭6."]},
  {"id":"sixNine","group":"added","aliases":"6(add9)","formula":"1 3 5 6 9","suffix":"6/9","title":["Мажорное трезвучие с секстой и ноной","Major six-nine chord","Tríada mayor con sexta y novena","Durdreiklang mit Sexte und None"],"explanation":["В C6/9 к трезвучию добавляются ля и ре. Септимы нет. Косая черта здесь разделяет числа, а в записи C/E после неё стоит басовая нота.","C6/9 adds A and D to C major, with no seventh. Here the slash separates two added intervals. In C/E the slash identifies the bass note.","Se añaden la sexta y la novena sin incluir la séptima. La barra de 6/9 une las dos cifras y no especifica una nota en el bajo.","Sexte und None kommen ohne Septime hinzu. Der Schrägstrich in 6/9 verbindet die beiden Zahlen und gibt keinen Basston an."]},
  {"id":"minorSixNine","group":"added","aliases":"m6(add9)","formula":"1 ♭3 5 6 9","suffix":"m6/9","title":["Минорное трезвучие с секстой и ноной","Minor six-nine chord","Tríada menor con sexta y novena","Molldreiklang mit Sexte und None"],"explanation":["Минорная терция, большая секста и большая нона. Септима не подразумевается.","A minor third, a major sixth and a major ninth. The symbol implies no seventh.","Tercera menor, sexta mayor y novena mayor. El cifrado no implica una séptima.","Kleine Terz, große Sexte und große None. Das Symbol setzt keine Septime voraus."]},
  {"id":"power","group":"sus","aliases":"power chord","formula":"1 5","suffix":"5","title":["Квинтовое созвучие","Power chord","Acorde de quinta","Quintklang"],"explanation":["В C5 звучат до и соль. Без терции квинта допускает и мажорное, и минорное продолжение.","A root and fifth leave the choice of major or minor open. In rock, players often double the root an octave higher.","La fundamental y la quinta, sin tercera, dejan abierta la distinción entre mayor y menor. En el rock suele duplicarse la fundamental a la octava superior.","Grundton und Quinte allein lassen Dur oder Moll offen. Im Rock wird der Grundton häufig eine Oktave höher verdoppelt."]},
  {"id":"sus2","group":"sus","aliases":"","formula":"1 2 5","suffix":"sus2","title":["Созвучие с секундой вместо терции","Suspended second chord","Acorde de segunda suspendida","Sus2-Akkord"],"explanation":["В Csus2 вместо терции ми звучит секунда ре. Добавьте к до–ре–соль ноту ми и сравните результат с Cadd2.","In Csus2 the note D replaces E. In Cadd2 both notes sound together.","La segunda sustituye a la tercera. En add2 se conserva la tercera.","Die Sekunde tritt an die Stelle der Terz. Bei add2 bleibt die Terz erhalten."]},
  {"id":"sus4","group":"sus","aliases":"sus","formula":"1 4 5","suffix":"sus4","title":["Созвучие с квартой вместо терции","Suspended fourth chord","Acorde de cuarta suspendida","Sus4-Akkord"],"explanation":["В Csus4 место терции занимает кварта. Сыграйте до–фа–соль и опустите фа в ми. Такое разрешение возможно, хотя обозначение sus4 само по себе его не требует.","The fourth replaces the third. In Csus4–C, F can resolve to E. A sus4 symbol on its own says nothing about preparation or resolution.","La cuarta sustituye a la tercera. Puede resolver 4→3, aunque sus4 no exige un retardo preparado.","Die Quarte ersetzt die Terz. Sie kann sich zur Terz auflösen (4→3). Ein vorbereiteter Vorhalt ist bei sus4 keine Voraussetzung."]},
  {"id":"seventhSus4","group":"sus","aliases":"","formula":"1 4 5 ♭7","suffix":"7sus4","title":["Септима и кварта вместо терции","Seventh chord with suspended fourth","Séptima con cuarta suspendida","Septakkord mit Quarte statt Terz"],"explanation":["При переходе G7sus4–G7 кварта до спускается в терцию си. Септима фа остаётся на месте.","In G7sus4–G7, C falls to B while F, the seventh, stays in place. The suspended fourth resolves to the third.","En 7sus4 → 7 la cuarta pasa a la tercera y la séptima se mantiene. La cuarta interrumpe la superposición habitual de terceras.","Bei 7sus4 → 7 geht die Quarte in die Terz über, die Septime bleibt liegen. Die Quarte unterbricht die übliche Terzschichtung."]},
  {"id":"ninthSus4","group":"sus","aliases":"","formula":"1 4 5 ♭7 9","suffix":"9sus4","title":["Нона и кварта вместо терции","Ninth chord with suspended fourth","Novena con cuarta suspendida","Nonenakkord mit Quarte statt Terz"],"explanation":["В G9sus4 над басом соль звучат до, ре, фа и ля. Оставьте септиму фа и нону ля на месте, а кварту до опустите в си. Получится G9.","A fourth replaces the third in a dominant ninth chord. In G9sus4, C takes the place of B while F and A supply the seventh and ninth.","El acorde incluye séptima menor y novena mayor. La cuarta sustituye a la tercera.","Zum Akkord gehören die kleine Septime und die große None. An die Stelle der Terz tritt die Quarte."]},
  {"id":"ninth","group":"ninths","aliases":"","formula":"1 3 5 ♭7 9","suffix":"9","title":["Мажорный нонаккорд с малой септимой","Dominant ninth","Novena de dominante","Dur-Nonenakkord mit kleiner Septime"],"explanation":["В C9 к звукам C7 добавляется большая нона ре. Если убрать септиму си-бемоль и оставить ре, получится Cadd9.","A dominant seventh chord with a major ninth. C9 includes both B♭ and D. Cadd9 keeps D and leaves out B♭.","Acorde de séptima de dominante con novena mayor. El cifrado 9 implica una séptima y add9 la omite. La función depende del contexto.","Ein Durdreiklang mit kleiner Septime und großer None. Bei 9 ist die Septime mitgemeint, bei add9 entfällt sie. Die Funktion ergibt sich aus dem Zusammenhang."]},
  {"id":"major9","group":"ninths","aliases":"Δ9","formula":"1 3 5 7 9","suffix":"maj9","title":["Мажорный нонаккорд с большой септимой","Major ninth chord","Novena mayor con séptima mayor","Dur-Nonenakkord mit großer Septime"],"explanation":["В Cmaj9 над трезвучием до–ми–соль звучат си и ре. Знак maj указывает на большую септиму си. В C9 септима на полтона ниже, а нона ре та же.","A major triad with a major seventh and a major ninth. In Cmaj9, maj tells you to use B natural. Both C9 and Cmaj9 have D as the ninth.","En Cmaj9, la indicación maj se refiere a la séptima mayor, si natural. La novena es re, igual que en C9.","Ein Durdreiklang mit großer Septime und großer None. Das maj bezieht sich auf die Septime. Die None ist ohne Zusatz bereits groß."]},
  {"id":"minor9","group":"ninths","aliases":"","formula":"1 ♭3 5 ♭7 9","suffix":"m9","title":["Минорный нонаккорд с малой септимой","Minor ninth chord","Acorde menor con séptima y novena","Moll-Nonenakkord mit kleiner Septime"],"explanation":["Сыграйте до–ми♭–соль–си♭ и добавьте сверху ре. Из Cm7 получится Cm9. Уберите си♭, оставив нону ре, и услышите Cm(add9).","A minor triad with a minor seventh and a major ninth. Compare m9 first with m7, then with m(add9).","Tríada menor con séptima menor y novena mayor. Compare m9 primero con m7 y luego con m(add9).","Ein Molldreiklang mit kleiner Septime und großer None. Vergleichen Sie m9 zunächst mit m7, dann mit m(add9)."]},
  {"id":"minorMajor9","group":"ninths","aliases":"","formula":"1 ♭3 5 7 9","suffix":"m(maj9)","title":["Минорный нонаккорд с большой септимой","Minor-major ninth chord","Acorde menor con séptima mayor y novena","Moll-Nonenakkord mit großer Septime"],"explanation":["В Cm(maj9) над минорным трезвучием звучат большая септима си и большая нона ре. Сравните с Cm9, опустив си на полтона.","A minor triad with a major seventh and a major ninth.","Tríada menor con séptima mayor y novena mayor.","Ein Molldreiklang mit großer Septime und großer None."]},
  {"id":"eleventh","group":"extensions","aliases":"","formula":"1 3 5 ♭7 9 11","suffix":"11","title":["Ундецимаккорд на основе малого мажорного септаккорда","Dominant eleventh","Oncena de dominante","Undezimakkord mit kleiner Septime"],"explanation":["В полном составе C11 есть и ми, и фа октавой выше. Разделите их между руками и послушайте малую нону. Если убрать терцию ми, оставшиеся звуки можно обозначить C9sus4.","The complete 11 chord includes both a major third and a perfect eleventh. A voicing without the third can also be written 9sus4.","El acorde completo de oncena incluye tercera mayor y oncena justa. Si se omite la tercera, también puede cifrarse como 9sus4.","Der vollständige Undezimakkord mit dem Symbol 11 enthält die große Terz und die reine Undezime. Entfällt die Terz, ist auch die Schreibweise 9sus4 möglich."]},
  {"id":"minor11","group":"extensions","aliases":"","formula":"1 ♭3 5 ♭7 9 11","suffix":"m11","title":["Минорный ундецимаккорд","Minor eleventh chord","Acorde menor con oncena","Moll-Undezimakkord"],"explanation":["К звукам Cm9 добавьте фа, чистую ундециму от до. Левой рукой возьмите до–ми♭–соль, правой си♭–ре–фа. В каждой руке получилось по трезвучию.","Add a perfect eleventh to m9. In Dm11, play D and A in the left hand and C, E, F and G in the right.","El acorde m11 añade una oncena justa a m9. Puede repartir las notas entre las dos manos sin duplicar el bajo.","Bei m11 kommt zu m9 die reine Undezime hinzu. Der vollständige Akkord lässt sich ohne Verdopplung des Basstons auf beide Hände verteilen."]},
  {"id":"thirteenth","group":"extensions","aliases":"","formula":"1 3 5 ♭7 9 11 13","suffix":"13","title":["Терцдецимаккорд на основе малого мажорного септаккорда","Dominant thirteenth","Trecena de dominante","Tredezimakkord mit kleiner Septime"],"explanation":["В C13 над басом до часто достаточно ми, си-бемоля и ля. Терция и септима определяют строение септаккорда, ля даёт большую терцдециму. Нону можно добавить, а квинту и чистую ундециму часто опускают.","A common C13 voicing places E–B♭–A over C in the bass. The ninth can be added, and the fifth and perfect eleventh often drop out. The seventh distinguishes C13 from C6.","Una disposición habitual de C13 es mi–si♭–la sobre do en el bajo. Puede añadirse la novena y omitirse la quinta y la oncena justa. La séptima distingue C13 de C6.","Eine häufige Lage von C13 ist E–B–A über dem Basston C. Die None kann hinzukommen, Quinte und reine Undezime entfallen oft. Die Septime unterscheidet C13 von C6."]},
  {"id":"major13","group":"extensions","aliases":"Δ13","formula":"1 3 5 7 9 11 13","suffix":"maj13","title":["Терцдецимаккорд с большой септимой","Major thirteenth chord","Trecena con séptima mayor","Tredezimakkord mit großer Septime"],"explanation":["В Cmaj13 звучит большая септима си. В C13 на её месте си♭. В нотах дан полный состав обоих аккордов. В сопровождении чистую ундециму фа часто опускают. Для фа♯ понадобится отдельное обозначение ♯11.","The major seventh distinguishes maj13 from 13. The full chord shown here includes the perfect eleventh, which players often omit. A raised eleventh is marked ♯11.","La séptima mayor distingue maj13 de 13. El acorde completo incluye la oncena justa, que suele omitirse al tocar. La oncena aumentada se indica con ♯11.","Die große Septime unterscheidet maj13 von 13. Die reine Undezime gehört zum vollständigen Aufbau, entfällt beim Spielen aber häufig. Die übermäßige Undezime wird mit ♯11 bezeichnet."]},
  {"id":"minor13","group":"extensions","aliases":"","formula":"1 ♭3 5 ♭7 9 11 13","suffix":"m13","title":["Минорный терцдецимаккорд","Minor thirteenth chord","Acorde menor con trecena","Moll-Tredezimakkord"],"explanation":["Если отложить большую сексту ещё на октаву вверх, получится большая терцдецима. В Cm13 это ля. Вместе с малой терцией ми-бемоль она придаёт аккорду дорийскую окраску.","The chord has a minor third and minor seventh. The major thirteenth is the Dorian sixth an octave higher. In Am13 that note is F♯.","El acorde combina tercera menor, séptima menor y trecena mayor. En Am13, la trecena es fa♯, un semitono por encima del sexto grado de la menor natural.","Der Akkord enthält eine kleine Terz, eine kleine Septime und eine große Tredezime. In Am13 ist die Tredezime Fis, einen Halbton höher als das F im natürlichen a-Moll."]},
  {"id":"seventhFlat5","group":"altered","aliases":"","formula":"1 3 ♭5 ♭7","suffix":"7(♭5)","title":["Малый мажорный септаккорд с пониженной квинтой","Dominant seventh with flat fifth","Séptima de dominante con quinta disminuida","Durseptakkord mit verminderter Quinte"],"explanation":["В C7(♭5) терция большая, а в Cm7♭5 малая. Квинта в обоих аккордах уменьшённая. Сравните ми и ми-бемоль над одним и тем же басом до.","The third is major and the fifth is diminished. In m7♭5 the third is minor.","La tercera es mayor y la quinta es disminuida. En m7♭5 la tercera es menor.","Die Terz ist groß und die Quinte vermindert. Bei m7♭5 ist die Terz klein."]},
  {"id":"seventhFlat9","group":"altered","aliases":"","formula":"1 3 5 ♭7 ♭9","suffix":"7(♭9)","title":["Септаккорд с малой ноной","Seventh chord with flat ninth","Séptima con novena menor","Septakkord mit kleiner None"],"explanation":["Над малым мажорным септаккордом добавлена малая нона. В доминантовой функции сравните её разрешение с обычной большой ноной.","In G7(♭9), A♭ sits a minor ninth above G. Compare G7(♭9)–C and G9–C. How far does the ninth move if it resolves to G in each version?","En G7(♭9), la novena menor es la♭. Al resolver en C, puede bajar a sol por semitono. Compare ese descenso con el de la natural a sol en G9–C.","Zum kleinen Durseptakkord kommt eine kleine None hinzu. Vergleichen Sie bei Dominantfunktion die Auflösung der kleinen und der großen None."]},
  {"id":"seventhSharp9","group":"altered","aliases":"","formula":"1 3 5 ♭7 ♯9","suffix":"7(♯9)","title":["Септаккорд с увеличенной ноной","Seventh chord with sharp ninth","Séptima con novena aumentada","Septakkord mit übermäßiger None"],"explanation":["В C7(♯9) одновременно звучат ми, большая терция, и ре-диез, увеличенная нона. На фортепиано ре-диез совпадает с ми-бемолем.","In C7(♯9), the augmented ninth D♯ shares a piano key with E♭. The major third E stays in the chord.","En C7(♯9), la novena aumentada re♯ es enarmónica de mi♭. La tercera mayor, mi, permanece en el acorde.","Bei C7(♯9) liegt die übermäßige None Dis auf derselben Taste wie Es. Die große Terz E bleibt im Akkord."]},
  {"id":"seventhSharp11","group":"altered","aliases":"","formula":"1 3 5 ♭7 ♯11","suffix":"7(♯11)","title":["Септаккорд с увеличенной ундецимой","Seventh chord with sharp eleventh","Séptima con oncena aumentada","Septakkord mit übermäßiger Undezime"],"explanation":["В C7(♯11) фа-диез добавляется к аккорду, поэтому чистую квинту соль можно сохранить. В C7(♭5) соль-бемоль занимает место квинты.","A raised eleventh can sound alongside a perfect fifth. C7(♯11) can include both F♯ and G. In C7(♭5), G♭ replaces G.","Se añade una oncena aumentada. La quinta se conserva salvo indicación contraria. Por eso ♯11 y ♭5 no siempre son intercambiables.","Die übermäßige Undezime klingt auf dem Klavier wie eine verminderte Quinte. Bei ♯11 kann die reine Quinte im Akkord bleiben, bei ♭5 wird sie erniedrigt."]},
  {"id":"seventhFlat13","group":"altered","aliases":"","formula":"1 3 5 ♭7 ♭13","suffix":"7(♭13)","title":["Септаккорд с малой терцдецимой","Seventh chord with flat thirteenth","Séptima con trecena menor","Septakkord mit kleiner Tredezime"],"explanation":["В C7(♭13) добавленная малая терцдецима ля-бемоль может звучать вместе с квинтой соль. В C7(♯5) соль-диез заменяет чистую квинту.","The ♭13 adds a minor thirteenth above the root. The full chord still contains the perfect fifth. A raised fifth would be marked ♯5.","La indicación ♭13 añade una trecena menor sobre la fundamental. El acorde completo conserva la quinta justa. Una quinta aumentada se indicaría con ♯5.","Der Zusatz ♭13 bezeichnet eine kleine Tredezime über dem Grundton. Im vollständigen Akkord bleibt die reine Quinte erhalten. Eine erhöhte Quinte würde man mit ♯5 kennzeichnen."]},
  {"id":"ninthSharp11","group":"altered","aliases":"","formula":"1 3 5 ♭7 9 ♯11","suffix":"9(♯11)","title":["Нонаккорд с увеличенной ундецимой","Ninth chord with sharp eleventh","Novena con oncena aumentada","Nonenakkord mit übermäßiger Undezime"],"explanation":["Разделите C9(♯11) между руками. Внизу сыграйте до–ми–соль, наверху си♭–ре–фа♯. В правой руке получилось увеличенное трезвучие от си♭.","The chord includes a minor seventh, a major ninth and an augmented eleventh. Divide the notes between the hands to avoid a wide stretch.","El acorde incluye séptima menor, novena mayor y oncena aumentada. Reparta las notas entre ambas manos para evitar una extensión excesiva.","Zum Akkord gehören die kleine Septime, die große None und die übermäßige Undezime. Verteilen Sie die Töne auf beide Hände, damit die Griffe bequem bleiben."]},
  {"id":"major9Sharp11","group":"altered","aliases":"","formula":"1 3 5 7 9 ♯11","suffix":"maj9(♯11)","title":["Нонаккорд с большой септимой и увеличенной ундецимой","Major ninth chord with sharp eleventh","Novena con séptima mayor y oncena aumentada","Nonenakkord mit großer Septime und übermäßiger Undezime"],"explanation":["Сыграйте C9(♯11) и поднимите си♭ на полтона. Большая септима си и увеличенная ундецима фа♯ придают Cmaj9(♯11) лидийскую окраску.","The major seventh distinguishes this chord from 9(♯11). The raised fourth above the root gives it a Lydian color.","La séptima mayor distingue este acorde de 9(♯11). La oncena aumentada equivale a una cuarta aumentada más una octava y aporta un color lidio.","Die große Septime unterscheidet diesen Akkord von 9(♯11). Die erhöhte vierte Stufe über dem Grundton verleiht ihm eine lydische Färbung."]},
  {"id":"thirteenthFlat9","group":"altered","aliases":"","formula":"1 3 5 ♭7 ♭9 11 13","suffix":"13(♭9)","title":["Терцдецимаккорд с малой ноной","Thirteenth chord with flat ninth","Trecena con novena menor","Tredezimakkord mit kleiner None"],"explanation":["В C13(♭9) над до звучат малая нона ре♭ и большая терцдецима ля. Чтобы услышать их рядом с терцией и септимой, возьмите левой рукой до и си♭, правой ре♭, ми и ля.","The full chord combines a minor ninth with a major thirteenth. In a shorter voicing, keep the third and seventh and leave out the fifth and perfect eleventh.","El acorde completo combina una novena menor con una trecena mayor. Al tocar suelen omitirse algunas notas intermedias, sobre todo la quinta y la oncena justa.","Der vollständige Akkord verbindet eine kleine None mit einer großen Tredezime. Beim Spielen entfallen oft einige Zwischentöne, vor allem die Quinte und die reine Undezime."]},
  {"id":"major7Sharp11","group":"altered","aliases":"","formula":"1 3 5 7 ♯11","suffix":"maj7(♯11)","title":["Большой мажорный септаккорд с увеличенной ундецимой","Major seventh chord with sharp eleventh","Séptima mayor con oncena aumentada","Großer Durseptakkord mit übermäßiger Undezime"],"explanation":["В Cmaj7(♯11) к аккорду до–ми–соль–си добавляется фа♯. Сыграйте его сверху и затем добавьте ре между си и фа♯. Так из Cmaj7(♯11) получится Cmaj9(♯11).","The symbol maj9(♯11) also calls for a ninth. To hear the effect of ♯11 on its own, add just that note to a plain maj7 chord.","El cifrado maj9(♯11) también pide la novena. Para apreciar el efecto de ♯11, añada solo esa nota a un acorde maj7.","Bei maj9(♯11) ist zusätzlich die None angegeben. Ergänzen Sie einen maj7-Akkord allein um die ♯11, um ihre Wirkung zu hören."]},
];

const modeGuide = [
  ["Каждый звукоряд можно сыграть вверх и вниз в пределах октавы. В мелодическом миноре сравните VI и VII ступени в обоих направлениях. В мелодии важны также устои и тяготения. Одной смены начальной ноты недостаточно, чтобы слух принял новую тонику.","Play each scale up and down over one octave. In melodic minor, compare the sixth and seventh degrees in each direction. In a melody, the notes where phrases come to rest help establish the tonal center. Starting the same tune on a different note may leave the tonic unchanged.","Toque cada escala en sentido ascendente y descendente a lo largo de una octava. En la menor melódica, compare los grados VI y VII en ambos sentidos. En una melodía importan también las notas de reposo y las que tienden hacia ellas. Cambiar solo la nota inicial puede dejar intacto el centro tonal.","Spielen Sie jede Skala über eine Oktave aufwärts und abwärts. Vergleichen Sie im melodischen Moll die VI. und VII. Stufe in beiden Richtungen. Welcher Ton in einer Melodie als Grundton wirkt, hören Sie vor allem an den Ruhepunkten und an den Schritten, die dorthin führen."],
  ["В режиме «До / ля» ориентируйтесь на белые клавиши. Для сравнения с натуральным мажором берём за тонику до, для сравнения с натуральным минором — ля. Все знаки стоят перед нотами. Сравните ля минор и ля дорийский. В дорийском вместо фа звучит фа♯.","With C / A selected, use the white keys as a reference. Scales compared with major start on C and those compared with natural minor start on A. Accidentals appear beside the notes. Compare A natural minor with A Dorian. In A Dorian, F becomes F♯.","Con la opción «Do / la», use las teclas blancas como referencia. Las escalas que se comparan con la mayor empiezan en do y las que se comparan con la menor natural empiezan en la. Las alteraciones se escriben junto a las notas. En la dórico, el fa de la menor natural pasa a ser fa♯.","Bei der Auswahl „C / A“ dienen die weißen Tasten als Orientierung. Skalen mit Dur als Bezug beginnen auf C, Skalen mit natürlichem Moll als Bezug auf A. Die Versetzungszeichen stehen direkt vor den Noten. In A-Dorisch wird das F aus dem natürlichen a-Moll zum Fis."],
  ["Цифры под нотами обозначают ступени. Знак ♯ перед цифрой повышает ступень на полтона, ♭ понижает. Какая нота получится, зависит от тоники. Например, в гармоническом ля миноре ♯7 — соль♯, а в гармоническом до миноре — си. В пентатонике ступени сохраняют свои номера.","The numbers below the notes show scale degrees. A ♯ before a number raises the degree by a semitone and a ♭ lowers it. In A harmonic minor, ♯7 is G♯. In C harmonic minor, it is B natural. A pentatonic scale keeps the numbers of the degrees it uses.","Los números bajo las notas indican los grados de la escala. Un ♯ delante del número eleva el grado un semitono y un ♭ lo baja. En la menor armónica, ♯7 es sol♯. En do menor armónica es si natural. Las pentatónicas conservan la numeración de los grados que incluyen.","Die Zahlen unter den Noten bezeichnen die Stufen. Ein ♯ vor der Zahl erhöht die Stufe um einen Halbton, ein ♭ erniedrigt sie. In harmonischem a-Moll ist ♯7 ein Gis, in harmonischem c-Moll ein H. In der Pentatonik behalten die Stufen ihre Nummern."],
  ["Чтобы сравнить все лады от одной ноты, выберите её вверху. Кнопки под нотами меняют тонику только в этой карточке. В меню H и B означают си и си-бемоль. Над нотами те же звуки подписаны по международной системе как B и B♭.","To compare all scales from the same note, select it at the top. The controls below a staff change just that example. C♯ and D♭ share a piano key but have different spellings.","Para comparar todas las escalas a partir de una misma nota, elíjala arriba. Los controles bajo cada pentagrama cambian solo ese ejemplo. Do♯ y re♭ comparten tecla en el piano y tienen distinta escritura.","Um alle Skalen vom selben Grundton aus zu vergleichen, wählen Sie ihn oben aus. Die Tasten unter den Noten gelten nur für das jeweilige Beispiel. Cis und Des liegen auf derselben Klaviertaste. In der internationalen Schreibweise entspricht B dem deutschen H und B♭ dem deutschen B."],
  ["Все примеры адаптированы к равномерно темперированному фортепиано. Макам и рага включают характерные мелодические обороты, интонацию и другие правила, выходящие за рамки одного звукоряда.","The examples use equal temperament. A piano scale can show a set of pitches, but a maqam or raga also has its own melodic phrases and nuances of intonation.","Los ejemplos se adaptan al piano de temperamento igual. Las tradiciones del maqam y del raga incluyen también giros melódicos, entonación y convenciones que van más allá de la escala.","Die Beispiele sind für das gleichstufig gestimmte Klavier eingerichtet. Zu einem Maqam oder Raga gehören auch charakteristische Melodiewendungen und die Art, wie einzelne Töne intoniert werden."],
];

const chordGuide = [
  ["В буквенной цифровке B — си, B♭ — си-бемоль. В академических названиях тональностей H-dur — си мажор, B-dur — си-бемоль мажор. Интервальные формулы отсчитываются от основного тона аккорда.","Count the intervals in each formula from the chord root. Here B means B natural and B♭ means B flat. In German key names, H-Dur is B major and B-Dur is B♭ major.","B significa si y B♭, si bemol. En los nombres alemanes de tonalidades, H-dur corresponde a si mayor y B-dur a si bemol mayor. Los intervalos se cuentan desde la fundamental del acorde.","In den internationalen Akkordsymbolen steht B für den deutschen Ton H und B♭ für das deutsche B. So ist B7 ein H-Dur-Dreiklang mit kleiner Septime, B♭7 ein B-Dur-Dreiklang mit kleiner Septime. Die Intervalle der Formel zählen vom Akkordgrundton aus."],
  ["В C9 есть малая септима. В Cadd9 её нет, но терция сохранена. В Csus2 секунда заменяет терцию. В C6 и C6/9 септима тоже не подразумевается. C6 — трезвучие с добавленной секстой, а I6 в схемах — секстаккорд.","C9 includes a minor seventh, B♭. Cadd9 leaves it out and keeps the third, E. In Csus2, D replaces E. C6 and C6/9 add a sixth without implying a seventh. In Roman numerals, I6 means a tonic triad in first inversion.","C9 incluye una séptima menor. Cadd9 la omite y conserva la tercera. En Csus2 la segunda sustituye a la tercera. C6 y C6/9 tampoco implican séptima. C6 añade una sexta a la tríada de do. I6 indica la primera inversión.","C9 enthält die kleine Septime B und die große None D. In Cadd9 fehlt die Septime. Bei Csus2 ersetzt D die Terz E. C6 und C6/9 ergänzen den Dreiklang um die große Sexte A, bei C6/9 kommt die None hinzu. Im Stufensymbol I6 bezeichnet die 6 die erste Umkehrung des Tonikadreiklangs."],
  ["maj7 и maj9 означают большую септиму, m — малую терцию. Без дополнительных знаков 7 означает малую септиму, 9 и 13 — большие интервалы, 11 — чистый. ♭9, ♯9, ♯11 и ♭13 изменяют соответствующий интервал на полутон. ♯11 не обязательно означает ноту с диезом.","The suffix m indicates a minor third. Both maj7 and maj9 include a major seventh. By default 7 is minor, 9 and 13 are major, and 11 is perfect. A ♭ or ♯ alters the interval by a semitone, as in ♭9, ♯9, ♯11 and ♭13. In F7(♯11), the raised note is B natural.","maj7 y maj9 incluyen una séptima mayor. m indica una tercera menor. Por defecto, la 7 es menor, la 9 y la 13 son mayores y la 11 es justa. ♭9, ♯9, ♯11 y ♭13 alteran el intervalo un semitono. Una ♯11 puede ser una nota natural.","Die Zusätze maj7 und maj9 bezeichnen eine große Septime, m eine kleine Terz. Ohne weitere Zeichen ist die Septime klein, die None und die Tredezime sind groß und die Undezime ist rein. ♭9, ♯9, ♯11 und ♭13 verändern das jeweilige Intervall um einen Halbton. In F7(♯11) ist die übermäßige Undezime ein H, also eine weiße Taste."],
  ["У трезвучия два обращения, у септаккорда три. Для добавленных тонов, sus и расширенных составов выбирается нижний звук. C/E задаёт ми в басу, V7/ii — побочную доминанту ко II ступени.","Triads have two inversions and seventh chords have three. For added-note, suspended and extended chords, you can choose the bass note. The slash in C/E puts E in the bass. In V7/ii it tells you which chord the dominant leads to.","Las tríadas tienen dos inversiones y los acordes de séptima, tres. En los acordes con notas añadidas, suspendidos o con extensiones se elige el bajo. C/E lleva mi en el bajo. V7/ii es la dominante secundaria de ii.","Dreiklänge haben zwei Umkehrungen, Septakkorde drei. Bei sus-Akkorden, Akkorden mit Zusatztönen und erweiterten Akkorden wählen Sie hier den Basston. Bei C/E steht E im Bass. In V7/ii verweist der Schrägstrich auf den Zielakkord der Zwischendominante, die zweite Stufe."],
  ["В расширенных аккордах показан полный состав. При игре можно отделить бас, опустить квинту и некоторые промежуточные надстройки. Терция, септима и характерная надстройка обычно наиболее существенны. Выбор зависит от мелодии и функции.","The examples show each extended chord in full. At the piano, start with the bass, third and seventh. Add the extension you want to hear. The melody and the role of the chord can help you decide whether to keep the fifth or add other notes.","Los acordes con extensiones muestran todas sus notas. Al tocar se puede separar el bajo y omitir la quinta o algunas extensiones intermedias. Suelen destacar la tercera, la séptima y la extensión característica. La elección depende de la melodía y de la función armónica.","Bei erweiterten Akkorden zeigen die Noten alle Akkordtöne. Am Klavier lässt sich der Bass getrennt spielen. Oft können Sie die Quinte oder einzelne Zwischentöne weglassen. Welche Töne den Klang prägen, hängt von Melodie und Funktion ab. Bei C13 sind es meist die Terz E, die Septime B und die Tredezime A."],
];

// Spelling is computed from both letter distance and pitch. For instance,
// the third of C♯ is E♯ and an altered ninth still has the letter of a ninth.
const roots = ['C', 'C#', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'G#', 'Ab', 'A', 'Bb', 'B'];
const signatures = ['Cb','Gb','Db','Ab','Eb','Bb','F','C','G','D','A','E','B','F#','C#'];
const letters = 'CDEFGAB';
const letter = step => (step % 7 + 7) % 7;
const natural = step => [0,2,4,5,7,9,11][letter(step)] + 12 * Math.floor(step / 7);
const inflection = s => [...s].reduce((n,c) => n + (c==='♭' || c==='b' ? -1 : c==='♯' || c==='#' ? 1 : 0), 0);
const symbol = (a,ascii=false) => (a<0 ? (ascii?'b':'♭') : (ascii?'#':'♯')).repeat(Math.abs(a));
const written = p => letters[letter(p.step)] + symbol(p.alt,true) + (4 + Math.floor(p.step / 7));
const tonicPitch = tonic => {
  const step = letters.indexOf(tonic[0]);
  const alt = inflection(tonic.slice(1));
  return {step,alt,pitch:natural(step)+alt};
};
function tone(root,degree) {
  const interval = parseInt(degree.replace(/[♭♯]/g,''),10) - 1;
  const step = root.step + interval;
  const pitch = root.pitch + natural(interval) + inflection(degree);
  return {step, pitch, degree, alt:pitch - natural(step)};
}
function displayNote(p, lang) {
  const i = letter(p.step), a = p.alt;
  if (lang==='de') {
    const n = 'CDEFGAH'[i];
    if (a>=0) return n + 'is'.repeat(a);
    if (i===6 && a===-1) return 'B';
    return (i===2 ? 'Es' : i===5 ? 'As' : n+'es') + 'es'.repeat(-a-1);
  }
  const names = lang==='ru' ? ['до','ре','ми','фа','соль','ля','си'] :
                lang==='es' ? ['do','re','mi','fa','sol','la','si'] : letters;
  return names[i] + symbol(a);
}
function tonicLabel(tonic,lang) {
  const p = tonicPitch(tonic), raw = displayNote(p,'en');
  const label = displayNote(p, lang==='ru'?'de':lang);
  return label===raw ? raw : label+' · '+raw;
}
function transpose(tonic,delta) {
  const chromatic = tonic.endsWith('b') ? ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B']
                                      : ['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B'];
  return chromatic[(tonicPitch(tonic).pitch+delta+12)%12];
}
function keyFor(root,minor) {
  const fifths = 7 * root.pitch - 12 * root.step - (minor ? 3 : 0);
  // For a theoretical key with more than seven signs write every accidental.
  return signatures[fifths+7] ?? 'C';
}
// Interval formulas are stored relative to major. Convert only the degree
// labels, never pitches. Scale staves use accidentals at the notes.
function scaleDegree(interval,minor) {
  const n = Number(interval.replace(/[♭♯]/g,''));
  if (n===8) return '1';
  return minor && [3,6,7].includes(n) ? symbol(inflection(interval)+1)+n : interval;
}
function scaleIntervals(pattern,descending) {
  if (descending && pattern.id==='melodic-minor') return modes.find(m => m.id==='aeolian').formula;
  return descending && pattern.descending ? pattern.descending : pattern.formula;
}
function scale(pattern,tonic,descending,lang) {
  const root = tonicPitch(tonic);
  const formula = scaleIntervals(pattern,descending);
  const pitches = [...formula.split(' '),'8'].map(d => tone(root,d));
  if (descending) pitches.reverse();
  const events = pitches.map((p,i) => ({
    name:displayNote(p,lang==='de'?'de':'en'), degree:scaleDegree(p.degree,pattern.minor),
    upperNotes:[written(p)], bassNotes:[], length:1,
    end:(i+1)%4===0 || i===pitches.length-1
  }));
  return {events,pitches,root};
}
function voicing(original,inversion) {
  const notes = original.map(p => ({...p}));
  function shift(p,octaves) { p.pitch += 12*octaves; p.step += 7*octaves; }
  // Preserve compound intervals in root position. Only reorder the notes
  // into a single octave when selecting a different bass.
  if (inversion) {
    const bass = original[inversion].pitch;
    notes.forEach(p => shift(p,Math.ceil((bass-p.pitch)/12)));
    notes.sort((a,b) => a.pitch-b.pitch);
  }
  while (notes[0].pitch>12 || notes.at(-1).pitch>31) notes.forEach(p => shift(p,-1));
  return notes;
}
function harmony(pattern,tonic,inversion) {
  const root = tonicPitch(tonic);
  const original = pattern.formula.split(' ').map(d => tone(root,d));
  const pitches = voicing(original,inversion);
  const tertian = (pitches.length===3 || pitches.length===4) &&
    original.every((p,i) => p.step===root.step+i*2);
  const figures = pitches.length===3 ? ['5/3','6','6/4'] : ['7','6/5','4/3','2'];
  const name = displayNote(root,'en') + pattern.suffix + (inversion ? '/'+displayNote(pitches[0],'en') : '');
  const events = [{
    name, degree:tertian ? figures[inversion] : original[inversion].degree,
    key:keyFor(root,pattern.formula.split(' ').includes('♭3')), upperNotes:pitches.map(written), bassNotes:[], length:4, end:true
  }];
  return {events,pitches,original,tertian};
}
function interval(from,to,t) {
  const steps = to.step - from.step;
  const deviation = to.pitch - from.pitch - natural(steps);
  const perfect = [0,3,4].includes(letter(steps));
  let quality;
  if (deviation===0) quality = perfect ? t('ч.','P','J','r') : t('б.','M','M','g');
  else if (!perfect && deviation===-1) quality = t('м.','m','m','k');
  else if (deviation>0) quality = deviation===1 ? t('ув.','A','A','ü') : t('дв.ув.','AA','AA','dü');
  else quality = deviation===(perfect?-1:-2) ? t('ум.','d','d','v') : t('дв.ум.','dd','dd','dv');
  return quality+(steps+1);
}
function normalize(s) {
  return s.toLowerCase().replace(/ё/g,'е').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/♭/g,'b').replace(/♯/g,'#').replace(/[–—−-]/g,' ').replace(/\s+/g,' ').trim();
}
function inversionLabel(i,original,tertian,lang,t) {
  const pitch = original[i], d = pitch.degree;
  const suffix = ' · '+displayNote(pitch,lang);
  if (!i) return t('Основной вид','Root position','Estado fundamental','Grundstellung') + suffix;
  if (!tertian) return t(d+' внизу',d+' in bass',d+' en el bajo',d+' im Bass') + suffix;
  if (original.length===3) return (i===1 ?
    t('Секстаккорд','First inversion','Primera inversión','Sextakkord') :
    t('Квартсекстаккорд','Second inversion','Segunda inversión','Quartsextakkord')) + suffix;
  return [
    '', t('Квинтсекстаккорд','First inversion','Primera inversión','Quintsextakkord'),
    t('Терцквартаккорд','Second inversion','Segunda inversión','Terzquartakkord'),
    t('Секундаккорд','Third inversion','Tercera inversión','Sekundakkord')
  ][i] + suffix;
}
const esc = s => String(s).replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function options(items,selected) {
  return items.map(([value,name])=>'<option value="'+esc(value)+'"'+(selected===value?' selected':'')+'>'+esc(name)+'</option>').join('');
}
function details(model,isMode,lang,t) {
  const {pitches,original} = model;
  const fact = (k,v) => '<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>';
  const notes = pitches.map(p=>displayNote(p,lang)).join(' – ');
  if (isMode) {
    const steps = pitches.slice(1).map((p,i)=>Math.abs(p.pitch-pitches[i].pitch)).join(' · ');
    const spans = pitches.map(p=>interval(model.root,p,t)).join(' · ');
    const changes = model.events.flatMap(({degree},i)=>{
      if (!/^[♯♭]/.test(degree)) return [];
      const p = pitches[i], from = {...p, alt:p.alt-inflection(degree)};
      return [degree+' '+displayNote(from,lang)+' → '+displayNote(p,lang)];
    });
    const alterations = pitches.length===8 && changes.length
      ? fact(t('Изменённые ступени','Altered degrees','Grados alterados','Veränderte Stufen'),changes.join(' · ')) : '';
    return fact(t('Ноты','Notes','Notas','Töne'),notes) +
      alterations +
      fact(t('Интервалы от тоники','Intervals above the tonic','Intervalos desde la tónica','Intervalle über dem Grundton'),spans) +
      fact(t('Шаги в полутонах','Steps in semitones','Pasos en semitonos','Schritte in Halbtönen'),steps);
  }
  const spans = ps => ps.slice(1).map(p=>interval(ps[0],p,t)).join(' · ');
  const series = original.slice(1).map((p,i)=>interval(original[i],p,t)).join(' + ');
  return fact(t('Ноты снизу вверх','Notes from low to high','Notas de grave a agudo','Töne von unten nach oben'),notes) +
    fact(t('Интервалы в основном виде','Intervals in root position','Intervalos en estado fundamental','Intervallfolge in Grundstellung'),series) +
    fact(t('От основного тона','Above the root','Desde la fundamental','Über dem Grundton'),spans(original)) +
    fact(t('От баса','Above the bass','Desde el bajo','Über dem Basston'),spans(pitches));
}
function mountCatalog(root,ctx,isMode) {
  const {lang,t,drawScore,markScore,mountPlayer,stop,keyboardSound} = ctx;
  const local = a => t(...a);
  const items = isMode ? modes : chords, families = isMode ? modeGroups : chordGroups;
  const tonics = roots.filter(n=>isMode || n!=='Gb').map(n=>[n,tonicLabel(n,lang)]);
  const key = isMode ? 'reference.modes.root' : 'reference.chords.root';
  // The paired preset belongs only to the global picker. A card always has a real tonic.
  const choices = isMode ? [['relative',t('До / ля','C / A','Do / la','C / A')],...tonics] : tonics;
  const stored = ctx.load(key,choices[0][0]);
  let selection = choices.some(([n])=>n===stored) ? stored : choices[0][0];
  const tonicFor = item => selection==='relative' ? (item.minor ? 'A' : 'C') : selection;
  const specific = new Map(), cleanups = new Map();
  const tonicTitle = isMode ? t('Тоника','Tonic','Tónica','Grundton') : t('Основной тон','Root','Fundamental','Grundton');
  const groupTitle = t('Группа','Group','Grupo','Gruppe');
  const all = t('Все группы','All groups','Todos los grupos','Alle Gruppen');
  const placeholder = isMode
    ? t('Название или ступени','Name or scale degrees','Nombre o grados','Name oder Stufen')
    : t('add9, уменьшённый, sus…','add9, diminished, sus…','add9, disminuido, sus…','add9, vermindert, sus…');
  const guideTitle = isMode
    ? t('Как читать и сравнивать','Reading and comparing modes','Cómo leer y comparar los modos','Skalen lesen und vergleichen')
    : t('Как читать обозначения','Reading chord symbols','Cómo leer el cifrado','Akkordsymbole lesen');
  const chevron = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 6 5 5 5-5"/></svg>';
  const picker = (name,label,opts) => '<span class="modes-picker"><select class="modes-'+name+'" aria-label="'+esc(label)+'">'+opts+'</select>'+chevron+'</span>';
  root.innerHTML = '<div class="modes-catalog">'+
    '<div class="card modes-filters"><div class="modes-filterrow">'+
    '<label><span>'+tonicTitle+'</span>'+picker('tonic',tonicTitle,options(choices,selection))+'</label>'+
    '<label><span>'+groupTitle+'</span>'+picker('group',groupTitle,options([["",all],...families.map(f=>[f.id,local(f.title)])],""))+'</label></div>'+
    '<div class="modes-searchbar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16 21 21"/></svg>'+
    '<input type="search" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="'+esc(placeholder)+'" placeholder="'+esc(placeholder)+'">'+
    '<output aria-live="polite"></output></div></div>'+
    '<details class="modes-guide"><summary>'+guideTitle+chevron+'</summary>'+
    (isMode ? modeGuide : chordGuide).map(a=>'<p>'+esc(local(a))+'</p>').join('')+
    '</details><div class="modes-library"></div></div>';
  const container = root.querySelector('.modes-catalog');
  const mainTonic = container.querySelector('.modes-tonic');
  const group = container.querySelector('.modes-group');
  const library = container.querySelector('.modes-library');
  const search = container.querySelector('input');
  const count = container.querySelector('output');

  function setup(card,item) {
    const state = specific.get(item.id) || {tonic:tonicFor(item),descending:false,inversion:0};
    specific.set(item.id,state);
    const title = card.querySelector('h3');
    const score = card.querySelector('.modes-score');
    const player = card.querySelector('.modes-player');
    const facts = card.querySelector('dl');
    const controls = card.querySelector('.modes-controls');
    const lower = t('На полтона ниже','Down a semitone','Bajar un semitono','Einen Halbton tiefer');
    const higher = t('На полтона выше','Up a semitone','Subir un semitono','Einen Halbton höher');
    const part = t('Нижний звук','Bass note','Nota del bajo','Basston');
    if (isMode) {
      controls.innerHTML = '<div class="modes-stepper">'+
        '<button type="button" aria-label="'+lower+'" data-delta="-1">−</button>'+
        picker('local',tonicTitle,options(tonics,state.tonic))+
        '<button type="button" aria-label="'+higher+'" data-delta="1">+</button></div>'+
        '<div class="segmented modes-direction" role="group" aria-label="'+t('Направление','Direction','Dirección','Richtung')+'">'+
        '<button type="button" data-way="up">'+t('Вверх','Up','Subir','Aufwärts')+'</button>'+
        '<button type="button" data-way="down">'+t('Вниз','Down','Bajar','Abwärts')+'</button></div>';
    } else {
      const {original,tertian} = harmony(item,state.tonic,0);
      controls.innerHTML = picker('bass',part,options(original.map((p,i)=>[i,inversionLabel(i,original,tertian,lang,t)]),state.inversion));
    }
    let cleanup, timer;
    function dispose() {
      clearTimeout(timer);
      cleanup?.();
      cleanup = null;
    }
    function render() {
      dispose();
      const model = isMode ? scale(item,state.tonic,state.descending,lang) : harmony(item,state.tonic,state.inversion);
      const {events} = model;
      title.textContent = item.id==='melodic-minor' && state.descending
        ? t('Мелодический минор — вниз','Descending melodic minor','Menor melódica descendente','Melodisches Moll abwärts')
        : local(item.title);
      facts.innerHTML = details(model,isMode,lang,t);
      if (isMode) {
        controls.querySelector('select').value = state.tonic;
        for (const button of controls.querySelectorAll('[data-way]')) {
          const selected = (button.dataset.way==='down')===state.descending;
          button.classList.toggle('active',selected);
          button.setAttribute('aria-pressed',String(selected));
        }
      }
      score.replaceChildren();
      player.replaceChildren();
      drawScore(score,events,{bass:false,singleLine:isMode,onTap(index) {
        stop();
        clearTimeout(timer);
        keyboardSound(events[index].upperNotes);
        markScore(score,index);
        timer = setTimeout(()=>markScore(score,-1),600);
      }});
      // The common player is calibrated in whole-note pulses. In the native
      // scale exercise each pulse contains two successive pitches.
      const playback = isMode ? events.map(e=>({...e,length:2})) : events;
      cleanup = mountPlayer(player,playback,{score,loop:false,bass:false});
    }
    controls.querySelector('select').onchange = e => {
      stop();
      if (isMode) state.tonic = e.target.value;
      else state.inversion = Number(e.target.value);
      render();
    };
    for (const button of controls.querySelectorAll('button')) {
      button.onclick = () => {
        stop();
        if (button.dataset.delta) state.tonic = transpose(state.tonic,Number(button.dataset.delta));
        else state.descending = button.dataset.way==='down';
        render();
      };
    }
    player.addEventListener('click',()=>clearTimeout(timer),true);
    render();
    cleanups.set(card,dispose);
  }
  function referenceLabel(item) {
    if (item.id==='ionian' || item.id==='aeolian') return local(item.feature);
    return item.minor
      ? t('Относительно натурального минора','Relative to natural minor','Respecto a la menor natural','Bezug auf natürliches Moll')
      : t('Относительно натурального мажора','Relative to major','Respecto a la escala mayor','Bezug auf Dur');
  }
  function cardMarkup(item) {
    const notation = item.suffix === '' ? t('maj / без суффикса','maj / no suffix','maj / sin sufijo','maj / ohne Zusatz')
                     : [item.suffix,item.aliases].filter(Boolean).join(' / ');
    return '<article class="card modes-entry" data-id="'+item.id+'">'+
      (isMode ? '' : '<div class="modes-symbols">'+esc(notation)+'</div>')+
      '<h3>'+esc(local(item.title))+'</h3>'+
      (isMode ? '<small class="modes-reference">'+esc(referenceLabel(item))+'</small>'
              : '<div class="modes-formula">'+esc(item.formula.split(' ').join(' – '))+'</div>')+
      '<div class="modes-score'+(isMode?'':' modes-chord')+'"></div>'+
      '<div class="modes-controls"></div><div class="modes-player"></div>'+
      '<details class="modes-info"><summary>'+t('Подробнее','Details','Detalles','Details')+chevron+'</summary>'+
      '<dl></dl>'+esc(local(item.explanation)).split('\n\n').map(p=>'<p>'+p+'</p>').join('')+
      '</details></article>';
  }
  const index = items.map(item=>{
    const formulas = isMode ? [false,true].map(down=>{
      const degrees = scaleIntervals(item,down).split(' ').map(d=>scaleDegree(d,item.minor));
      degrees.push('1');
      return (down ? degrees.reverse() : degrees).join(' ');
    }) : [item.formula];
    return {
      item,
      terms:[local(item.title),item.aliases,...formulas,item.suffix||'',item.feature ? local(item.feature) : '',local(item.explanation)].map(normalize)
    };
  });
  function clear() {
    stop();
    for (const cleanup of cleanups.values()) cleanup();
    cleanups.clear();
  }
  function refresh() {
    clear();
    const q = normalize(search.value);
    const members = index.filter(({item,terms})=>
      (!group.value || group.value===item.group) &&
      (!q || terms.some(s=>s.includes(q)) || normalize((specific.get(item.id)?.tonic ?? tonicFor(item))+(item.suffix||'')).includes(q))
    ).map(({item})=>item);
    count.textContent = String(members.length);
    library.innerHTML = members.length ? families.map(family=>{
      const list = members.filter(item=>item.group===family.id);
      if (!list.length) return '';
      return '<section><h2>'+esc(local(family.title))+'</h2>'+
        (family.summary ? '<p class="modes-summary">'+esc(local(family.summary))+'</p>' : '')+
        '<div class="modes-grid">'+list.map(cardMarkup).join('')+'</div></section>';
    }).join('') : '<p class="modes-empty">'+t('Ничего не найдено','No matches','Sin resultados','Keine Treffer')+'</p>';
    for (const card of library.querySelectorAll('.modes-entry')) {
      setup(card, members.find(item=>item.id===card.dataset.id));
    }
  }
  mainTonic.onchange = () => {
    selection = mainTonic.value;
    for (const item of items) {
      const state = specific.get(item.id);
      if (state) state.tonic = tonicFor(item);
    }
    ctx.save(key,selection);
    refresh();
  };
  group.onchange = search.oninput = refresh;
  refresh();
  return () => {
    clear();
    mainTonic.onchange = group.onchange = search.oninput = null;
  };
}

export function mountModes(root,ctx) { return mountCatalog(root,ctx,true); }

// The same order as the Stagecharts keypad. Every quality uses a catalogue
// entry so spelling, figures and playback all come from one interval formula.
const padKeys = [...letters,'♭','♯','m','7','maj7','sus4','/','6','9','dim','add9','aug','ø7','⌫'];
const qualities = {
  m:'minor', '7':'seventh', maj7:'major7', sus4:'sus4', '6':'sixth', '9':'ninth',
  dim:'diminished', add9:'add9', aug:'augmented', 'ø7':'halfDiminished7'
};
const combinations = {
  minor:{7:'minor7',maj7:'minorMajor7',6:'minor6',9:'minor9',add9:'minorAdd9'},
  seventh:{m:'minor7',sus4:'seventhSus4',dim:'diminished7',aug:'augmented7',9:'ninth'},
  major7:{m:'minorMajor7',aug:'augmentedMajor7',9:'major9'},
  minor7:{6:'minor6',add9:'minorAdd9',7:'minor7',9:'minor9',maj7:'minorMajor7'}, minorMajor7:{maj7:'minorMajor7',9:'minorMajor9',7:'minor7'},
  diminished:{7:'diminished7'}, augmented:{7:'augmented7',maj7:'augmentedMajor7'},
  sus4:{7:'seventhSus4',9:'ninthSus4'}, seventhSus4:{9:'ninthSus4'},
  sixth:{m:'minor6',9:'sixNine',add9:'sixNine'}, minor6:{7:'minor7',9:'minorSixNine',add9:'minorSixNine'},
  ninth:{7:'seventh',m:'minor9',sus4:'ninthSus4',6:'sixNine'}, sixNine:{m:'minorSixNine'},
  add9:{m:'minorAdd9',6:'sixNine'}, minorAdd9:{7:'minor7',9:'minor9',6:'minorSixNine'},
  major9:{7:'major7',m:'minorMajor9'}, minorMajor9:{7:'minorMajor7'}, minor9:{7:'minor7',6:'minorSixNine',maj7:'minorMajor9'}
};
const freshChord = (root='C') => ({root,quality:'major',bass:null});
function enterKey(state,key) {
  // null means root position, '' waits for the note after a slash.
  if (letters.includes(key)) return state.bass==='' ? {...state,bass:key} : freshChord(key);
  if (key==='/') return {...state,bass:state.bass===null ? '' : null};
  if (key==='♯' || key==='♭') {
    if (state.bass==='') return state;
    const field = state.bass ? 'bass' : 'root';
    const note = state[field], sign = key==='♯' ? '#' : 'b';
    return {...state,[field]:note[0]+(note.endsWith(sign) ? '' : sign)};
  }
  const triad = state.quality.startsWith('minor') ? 'minor' : state.quality.startsWith('augmented') ? 'augmented' : state.quality.startsWith('diminished') ? 'diminished' : '';
  const quality = combinations[state.quality]?.[key] || combinations[triad]?.[key] || qualities[key];
  return quality ? {...state,quality,bass:state.bass||null} : state;
}
function padVoicing(item,state) {
  const name = p => displayNote(p,'en');
  const bass = state.bass && tonicPitch(state.bass);
  const model = harmony(item,state.root,0);
  const i = bass ? model.original.findIndex(p=>name(p)===name(bass)) : 0;
  if (i>0) return {...harmony(item,state.root,i),inversion:i};
  if (i===0 && bass) model.events[0].name+='/'+name(bass);
  if (i<0) {
    // An independent bass is a separate voice, never an inversion.
    do { bass.step-=7; bass.pitch-=12; } while (bass.pitch>=model.pitches[0].pitch);
    model.events[0].bassNotes=[written(bass)];
    model.events[0].degree='';
    model.events[0].name+='/'+name(bass);
    model.pitches.unshift(bass);
  }
  return {...model,inversion:i};
}
export function mountChords(root,ctx) {
  const {lang,t,icon,stop,keyboardSound,drawScore,markScore} = ctx;
  const label = {
    pad:t('Собрать аккорд','Build a chord','Armar un acorde','Akkord bilden'),
    catalog:t('Справочник','Reference','Catálogo','Nachschlagen'),
    play:t('Послушать','Play','Escuchar','Anhören'),
    clear:t('Сбросить','Reset','Restablecer','Zurücksetzen'),
    bass:t('Бас','Bass','Bajo','Bass'),
    pending:t('Выберите ноту баса','Choose a bass note','Elige la nota del bajo','Basston wählen'),
    all:t('Другие аккорды','More chords','Más acordes','Weitere Akkorde'),
    info:t('Подробнее','Details','Detalles','Details')
  };
  const names = {'/':label.bass,'⌫':t('Шаг назад','Undo','Deshacer','Rückgängig'),
    '♭':t('Бемоль','Flat','Bemol','Be'),'♯':t('Диез','Sharp','Sostenido','Kreuz')};
  const get = selector => root.querySelector(selector);
  const groupButtons = group => chords.filter(c=>c.group===group.id).map(c=>
    '<button type="button" data-quality="'+c.id+'" title="'+esc(t(...c.title))+'">'+esc(c.suffix || 'maj')+'</button>').join('');
  root.innerHTML = '<div class="segmented chord-tabs">'+['pad','catalog'].map(id=>
    '<button type="button" data-view="'+id+'">'+label[id]+'</button>').join('')+'</div>'+
    '<div class="chord-pad modes-catalog card">'+
      '<div class="pad-result">'+
        '<div class="spread"><button type="button" class="icon-btn round-play" aria-label="'+label.play+'">'+icon('play')+'</button>'+
          '<output class="pad-symbol" aria-live="polite"></output>'+
          '<button type="button" data-key="clear" class="icon-btn" aria-label="'+label.clear+'">'+icon('reset')+'</button></div>'+
        '<div class="pad-title"></div><div class="pad-score"></div>'+
        '<div class="pad-tones"></div><div class="pad-position"></div>'+
      '</div>'+
      '<div class="pad-input">'+
        '<div class="pad-keys" role="group" aria-label="'+label.pad+'">'+padKeys.map(k=>
          '<button type="button" data-key="'+k+'"'+(names[k]?' aria-label="'+names[k]+'"':'')+'>'+k+'</button>').join('')+'</div>'+
        '<div class="pad-bass" role="group" aria-label="'+label.bass+'"><span>'+label.bass+'</span><div></div></div>'+
        '<details class="pad-all"><summary>'+label.all+icon('chevron')+'</summary>'+
          chordGroups.map(g=>'<h3>'+esc(t(...g.title))+'</h3><div>'+groupButtons(g)+'</div>').join('')+
        '</details>'+
        '<details class="modes-info"><summary>'+label.info+icon('chevron')+'</summary><div></div></details>'+
      '</div>'+
    '</div><div class="chord-catalog" hidden></div>';
  const pad=get('.chord-pad'), library=get('.chord-catalog'), score=get('.pad-score');
  const history=[];
  let state=freshChord(),disposeCatalog,timer;
  function resetPlayback() {
    stop();
    clearTimeout(timer);
    markScore(score,-1);
  }
  function render() {
    const item=chords.find(c=>c.id===state.quality);
    const model=padVoicing(item,state);
    const {events,pitches,original,inversion,tertian}=model;
    const pending=state.bass==='';
    const current=events[0];
    const play=()=>{
      clearTimeout(timer);
      keyboardSound([...current.bassNotes,...current.upperNotes]);
      markScore(score,0);
      timer=setTimeout(()=>markScore(score,-1),1150);
    };
    get('.round-play').onclick=play;
    get('.pad-symbol').textContent=current.name+(pending?'/':'');
    get('.pad-title').textContent=t(...item.title);
    get('.pad-tones').textContent=pitches.map(p=>displayNote(p,lang)).join(' · ');
    get('.pad-position').textContent=pending ? label.pending :
      inversion<0 ? label.bass+' · '+displayNote(pitches[0],lang) : inversionLabel(inversion,original,tertian,lang,t).split(' · ')[0];
    drawScore(score,[{...current,name:''}],{bass:inversion<0,onTap:play});
    const selected=state.bass===null ? state.root : state.bass;
    const isActive=k=>letters.includes(k) ? k===selected[0] :
      k==='/' ? state.bass!==null : k==='♭' ? selected.endsWith('b') : k==='♯' ? selected.endsWith('#') :
      k==='m' ? item.id.startsWith('minor') : k==='7' ? ['seventh','minor7','diminished7','augmented7','seventhSus4'].includes(item.id) :
      k==='maj7' ? ['major7','minorMajor7','augmentedMajor7'].includes(item.id) :
      k==='sus4' ? item.id.toLowerCase().endsWith('sus4') : k==='dim' ? item.id.startsWith('diminished') :
      k==='aug' ? item.id.startsWith('augmented') : k==='add9' ? ['add9','minorAdd9'].includes(item.id) :
      k==='6' ? ['sixth','minor6','sixNine','minorSixNine'].includes(item.id) :
      k==='9' ? item.group==='ninths'||item.id.endsWith('Nine')||item.id==='ninthSus4' : qualities[k]===item.id;
    for(const key of pad.querySelectorAll('.pad-keys button')) {
      const k=key.dataset.key;
      if(k==='⌫') key.disabled=!history.length;
      else {
        key.disabled=pending && !letters.includes(k) && k!=='/';
        key.setAttribute('aria-pressed',String(isActive(k)));
      }
    }
    const bassRow=get('.pad-bass div');
    if(bassRow.dataset.chord!==state.root+item.id) {
      bassRow.dataset.chord=state.root+item.id;
      bassRow.innerHTML=original.map((p,i)=>'<button type="button" data-bass="'+i+'" aria-label="'+esc(inversionLabel(i,original,tertian,lang,t))+'">'+displayNote(p,'en')+'</button>').join('');
    }
    for(const key of bassRow.children) key.setAttribute('aria-pressed',String(!pending && +key.dataset.bass===inversion));
    for(const key of pad.querySelectorAll('[data-quality]')) key.setAttribute('aria-pressed',String(key.dataset.quality===item.id));
    get('.modes-info > div').innerHTML='<div class="modes-formula">'+esc(item.formula.split(' ').join(' – '))+'</div><dl>'+
      details(model,false,lang,t)+'</dl>'+esc(t(...item.explanation)).split('\n\n').map(p=>'<p>'+p+'</p>').join('');
  }
  pad.onclick=e=>{
    const button=e.target.closest('button');
    if(!button || button.classList.contains('round-play')) return;
    const {key,quality,bass}=button.dataset;
    resetPlayback();
    if(key==='clear') {
      state=freshChord();
      history.length=0;
    } else if(key==='⌫') state=history.pop() || freshChord();
    else {
      let next;
      if(quality) {
        next={...state,quality,bass:state.bass||null};
        get('.pad-all').open=false;
        get('.pad-all summary').focus({preventScroll:true});
      } else if(bass!==undefined) {
        const item=chords.find(c=>c.id===state.quality);
        const p=harmony(item,state.root,0).original[+bass];
        next={...state,bass:+bass ? letters[letter(p.step)]+symbol(p.alt,true) : null};
      } else next=enterKey(state,key);
      if(next.root!==state.root || next.quality!==state.quality || next.bass!==state.bass) {
        history.push(state);
        if(history.length>64) history.shift();
        state=next;
      }
    }
    render();
  };
  const tabs=[...root.querySelectorAll('[data-view]')];
  function switchTo(id) {
    resetPlayback();
    pad.hidden=id!=='pad';
    library.hidden=!pad.hidden;
    tabs.forEach(b=>{
      const active=b.dataset.view===id;
      b.classList.toggle('active',active);
      b.setAttribute('aria-pressed',String(active));
    });
    if(pad.hidden && !disposeCatalog) disposeCatalog=mountCatalog(library,ctx,false);
  }
  for(const tab of tabs) tab.onclick=()=>switchTo(tab.dataset.view);
  render();
  switchTo('pad');
  return ()=>{resetPlayback();disposeCatalog?.();};
}
