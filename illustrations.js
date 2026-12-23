// Pequeñas ilustraciones decorativas en el mismo orden que el horario.
const ink = '#25395D', blue = '#3786E9', sky = '#60CAFA', teal = '#13B5A3'
const red = '#FF6054', cherry = '#D8384C', gold = '#FFCA37', orange = '#FF912F'
const green = '#84D23D', leaf = '#32A550', violet = '#8660DB', white = '#FFF'

const shape = (color, d) => `<path fill="${color}" d="${d}"/>`
const line = (color, width, d) => `<path fill="none" stroke="${color}" stroke-width="${width}" d="${d}"/>`
const dot = (color, x, y, r) => `<circle fill="${color}" cx="${x}" cy="${y}" r="${r}"/>`
const rotate = (degrees, drawing) => `<g transform="rotate(${degrees} 24 24)">${drawing}</g>`
const beads = (color, y, xs) => xs.map(x =>
  dot(color, x, y, 3.8) + dot(white, x - 1, y - 1.2, 1)
).join('')
const eye = x => dot(white, x, 21, 7.4) + dot(ink, x, 21, 4.4) + dot(white, x - 1, 19, 1.6)

const drawings = [
  // Desayuno
  rotate(-12,
    shape('#B3632C', 'M8 22C-1 15 6 4 24 4S49 15 40 22V37Q40 43 34 43H14Q8 43 8 37Z') +
    shape('#EE9E42', 'M8 20C0 13 7 4 24 4S48 13 40 20V34Q40 40 34 40H14Q8 40 8 34Z') +
    shape('#FFDA82', 'M11 19C4 13 11 7 24 7S44 13 37 19V34Q37 37 34 37H14Q11 37 11 34Z') +
    shape(white, 'M15 18C15 10 27 9 30 15S38 18 35 26S28 33 21 32S11 26 14 22Z') +
    dot(orange, 24, 23, 6.8) + dot(gold, 24, 21.8, 6.3) + dot('#FFF9AB', 22, 19, 1.8)
  ),

  // Ábaco
  rotate(-7,
    line('#7D92BA', 2.5, 'M6 14H42M6 24H42M6 34H42') +
    line('#2E67BD', 5, 'M6 39V9Q6 7 8 7H40Q42 7 42 9V39M4 41H44') +
    line(blue, 3, 'M6 36V9Q6 7 8 7H40Q42 7 42 9V36') +
    beads(red, 14, [13, 21, 35]) + beads(gold, 24, [13, 27, 35]) + beads(teal, 34, [13, 21, 29])
  ),

  // Pausa activa
  line(orange, 3, 'M3 10H8M9 4H14M2 16H5') +
  rotate(17,
    shape(ink, 'M5 24H44Q48 34 40 36H6Q2 36 3 31Z') +
    shape(white, 'M4 25L44 24Q47 31 41 33H6Q3 33 3 30Z') +
    shape(red, 'M4 27L6 14Q7 10 11 14Q15 18 19 11Q21 8 24 11L35 18Q45 19 45 26Q28 30 4 27') +
    shape(cherry, 'M4 27L5 20Q10 20 13 25Q30 27 45 24V27Q32 30 4 27') +
    line(white, 2.5, 'M24 13L20 17M29 16L25 20M34 19L30 23') +
    shape(gold, 'M10 18L16 21L12 22L15 25L7 22L11 21Z')
  ),

  // Idiomas
  line(orange, 4, 'M15 42H19M29 42H33') +
  shape(leaf, 'M7 21Q4 13 7 5L16 10Q24 7 32 10L41 5Q44 13 41 21C51 35 39 41 24 41S-3 35 7 21Z') +
  shape(green, 'M8 20C8 5 40 5 40 20V29C40 46 8 46 8 29Z') +
  shape('#C1E955', 'M13 28Q24 21 35 28C33 45 15 45 13 28') +
  eye(16.5) + eye(31.5) +
  shape(orange, 'M20 27Q24 23 28 27L24 32Z') +
  line(leaf, 2, 'M18 33L20 35L22 33M26 33L28 35L30 33'),

  // Descanso
  shape(blue, 'M22 4Q24 1 26 4C31 11 40 20 40 28A16 16 0 1 1 8 28C8 20 17 11 22 4') +
  shape(sky, 'M22 4Q24 1 26 4C29 9 36 17 36 25A14 14 0 0 1 8 28C8 20 17 11 22 4') +
  line(white, 3, 'M14 27Q14 23 18 18') + dot(white, 15, 32, 1.5),

  // Lectura
  rotate(-8,
    shape('#2674B8', 'M9 28H41Q45 35 41 41H9C1 41 1 28 9 28') +
    shape(white, 'M11 31H40V38H11C6 38 6 31 11 31') +
    shape(teal, 'M6 17H38C46 17 46 30 38 30H6Q2 24 6 17') +
    shape('#DAF7EE', 'M7 20H36C41 20 41 27 36 27H7Z') +
    shape(cherry, 'M10 6H41V19H10C2 19 2 6 10 6') +
    shape(red, 'M6 10Q6 5 12 5H40Q42 5 42 10Z') +
    shape(white, 'M12 10H40V16H12C7 16 7 10 12 10') +
    shape(gold, 'M26 12H33V23L29.5 20L26 23Z')
  ),

  // Creatividad
  shape('#E79039', 'M24 6C46 6 51 34 38 32Q26 29 30 37C36 48 4 47 4 26A20 20 0 0 1 24 6') +
  shape('#FFCB70', 'M24 4C44 4 51 32 38 29Q24 26 29 35C34 44 4 44 4 24A20 20 0 0 1 24 4') +
  dot(red, 14, 15, 4.5) + dot(violet, 25, 11, 4.5) + dot(blue, 36, 17, 4.5) +
  dot(teal, 11, 26, 4.5) + dot('#CD7532', 21, 32, 3.5) + dot(white, 21, 33, 2.7),

  // Televisión
  line(ink, 3, 'M16 5L24 13L33 4M13 37L11 42M35 37L37 42') +
  '<rect x="3" y="11" width="42" height="29" rx="6" fill="#5946AC"/>' +
  '<rect x="3" y="11" width="42" height="26" rx="6" fill="#8660DB"/>' +
  '<rect x="7" y="15" width="26" height="18" rx="4" fill="#2A446E"/>' +
  shape('#60CAFA', 'M10 29V20Q10 18 12 18H25L19 30H12Q10 30 10 29') +
  shape(white, 'M17 18V30L27 24Z') + dot(gold, 39, 19, 2.6) + dot('#E3CEFE', 39, 27, 2.6),

  // Deporte
  rotate(10,
    dot('#B5CAE2', 24, 24, 20.5) + dot(white, 23, 22, 18.5) +
    [0, 72, 144, 216, 288].map(angle => rotate(angle,
      line('#8396AE', 1.5, 'M24 17V9M18 7L9 13') +
      shape(ink, 'M16 5.8Q24 2 32 5.8L28 11H20Z')
    )).join('') +
    shape(ink, 'M24 15L32.6 21.2L29.3 31.3H18.7L15.4 21.2Z')
  ),

  // Ayuda en casa
  rotate(38,
    line('#995634', 5, 'M24 4V25') + line('#E78E55', 2.3, 'M23 4V23') +
    shape(orange, 'M16 26Q24 22 32 26L38 39Q25 45 10 39Z') +
    shape(gold, 'M16 26H30L35 38Q23 42 10 37Z') +
    line(orange, 2, 'M18 40L20 33M25 41V34M31 39L30 36') +
    line(teal, 6, 'M17 26H31') + line('#42D5B9', 2, 'M17 25H28')
  ),

  // Juego libre
  rotate(-13,
    shape(blue, 'M24 9H37Q40 9 40 12V22Q30 17 30 25T40 28V37Q40 40 37 40H24Z') +
    shape(leaf, 'M24 40H10Q7 40 7 37V28Q17 33 17 25T7 22V12Q7 9 10 9H21Q16 1 24 1T27 9H24V22Q33 17 33 25T24 28Z') +
    shape(green, 'M24 37H10Q7 37 7 34V28Q17 33 17 25T7 22V12Q7 9 10 9H24V20Q33 15 33 23T24 26Z')
  ),

  // Almuerzo
  shape(leaf, 'M9 25Q1 17 11 14Q14 1 25 12Q30 6 37 12Q46 12 39 25Z') +
  dot(red, 15, 18, 6) + dot(gold, 29, 18, 7) +
  shape(green, 'M15 25Q13 16 19 19Q18 9 27 16L32 22Q31 12 41 13Q42 24 34 25Z') +
  line('#127B84', 5, 'M17 40H31') +
  shape('#138F98', 'M4 23H44C42 47 6 47 4 23') +
  shape(teal, 'M4 23H38C34 43 6 42 4 23') +
  line('#61DBBB', 4, 'M5 23H43') + line(white, 2.5, 'M11 28L14 32'),

  // Videojuegos
  rotate(-10,
    shape('#563AA8', 'M10 12Q15 7 22 12H26Q35 6 40 15C46 25 48 48 36 38L29 31H19L12 38C0 48 2 22 10 12Z') +
    shape(violet, 'M10 11Q15 6 22 11H26Q35 5 40 14C46 24 47 44 36 34L29 28H19L12 34C1 44 2 20 10 11Z') +
    line(white, 3.8, 'M11 21H20M15.5 16.5V25.5') +
    dot(gold, 30, 23, 2.8) + dot('#FF8C99', 36, 18, 2.8)
  ),

  // Proyecto personal
  rotate(42,
    shape(orange, 'M19 33Q17 40 24 47Q31 40 29 33Z') +
    shape(gold, 'M21 33Q20 38 24 42Q28 38 27 33Z') +
    shape(cherry, 'M16 20Q7 24 10 40L20 32H28L38 40Q41 24 32 20Z') +
    shape('#AFD5F6', 'M24 1Q10 12 17 33H31Q38 12 24 1') +
    shape(white, 'M24 1Q10 12 17 32H26Q32 15 24 1') +
    shape(red, 'M16.4 11Q19 4.5 24 1Q29 4.5 31.6 11Z') +
    dot('#2666BA', 24, 19, 6) + dot(sky, 24, 19, 4) + dot(white, 23, 18, 1.6) +
    line(blue, 4, 'M18 33H30')
  ),

  // Merienda
  line('#794629', 3.8, 'M24 17Q24 10 18 6') +
  shape(leaf, 'M24 13Q25 1 39 4Q36 14 24 13') +
  shape(cherry, 'M24 15C45 3 46 37 33 43Q29 45 24 42Q19 45 15 43C2 37 3 3 24 15') +
  shape(red, 'M24 15Q34 9 38 17C38 35 26 44 14 39C4 33 4 4 24 15') +
  line('#FFD8CE', 3.5, 'M13 24Q13 20 17 19'),

  // Amigos y juegos
  line(ink, 1.8, 'M22 33C19 47 8 26 5 42') +
  shape(red, 'M9 34L14 40L16 33L9 38Z') +
  shape(gold, 'M26 3L44 21L22 36L9 13Z') +
  shape(blue, 'M26 3L44 21L25 17L22 36L9 13L25 17Z') +
  line('#FFF1CB', 1.5, 'M9 13L44 21M26 3L22 36') +
  shape(red, 'M16 32L27 40L28 33L16 39Z'),

  // Cena familiar
  rotate(-19,
    shape(orange, 'M5 14Q24 1 43 14L26 44Q24 47 22 44Z') +
    shape('#FFD450', 'M7 14Q24 3 41 14L24 42Z') +
    line('#D8722F', 7, 'M6 14Q24 3 42 14') +
    line('#FFAC45', 5, 'M6 12Q24 1 42 12') +
    dot(red, 18, 20, 4.5) + dot(red, 31, 17, 4) + dot(red, 25, 30, 4.5) +
    line(leaf, 3, 'M27 23L30 24M21 14L23 13')
  ),

  // Rutina de noche
  shape(orange, 'M19 4C-6 12 2 45 24 44Q39 43 44 29C26 39 10 22 19 4') +
  shape(gold, 'M19 4C-4 13 2 40 23 40Q36 40 44 29C26 39 10 22 19 4') +
  shape(gold, 'M32 4L35 10L42 11L37 16L38 23L32 20L26 23L27 16L22 11L29 10Z') +
  line('#985929', 2.3, 'M11 24Q13 28 16 24') + dot('#FF9560', 11, 30, 2.4),

  // A dormir
  rotate(-12,
    shape(blue, 'M4 18Q-1 9 9 12Q23 14 37 12Q48 9 44 18Q42 28 44 35Q49 44 37 41Q23 39 10 41Q0 44 4 35Q6 27 4 18') +
    shape(sky, 'M4 18Q-1 9 9 12Q23 14 37 12Q48 9 43 18Q41 28 42 34Q44 40 37 37Q24 35 10 38Q1 40 4 34Q6 27 4 18') +
    line('#C3EEFF', 2.5, 'M9 23Q9 17 15 18') +
    line(ink, 2.4, 'M12 27Q15 31 18 27M24 27Q27 31 30 27')
  ) +
  line(ink, 3, 'M23 14H28L23 20H28M32 4H41L32 13H41')
]

export function illustration(index) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round">${drawings[index] ?? ''}</svg>`
}

// Las propuestas semanales comparten los dibujos del horario cuando coinciden.
const weeklyArt = [
  drawings[6],
  // Ciencia
  shape('#9ACBF3', 'M16 8H32V20L44 38Q47 45 39 45H9Q1 45 4 38L16 20Z') +
  shape('#F1FFFF', 'M19 9H29V21L41 38Q43 42 39 42H9Q5 42 7 38L19 21Z') +
  shape(teal, 'M13 29Q18 26 24 29T35 29L41 38Q43 42 38 42H10Q5 42 7 38Z') +
  dot('#A7FFF5', 17, 36, 2.8) + dot('#A7FFF5', 27, 33, 1.6) +
  line(blue, 5, 'M15 8H33') + dot(teal, 36, 15, 2) + dot(teal, 9, 4, 3),

  // Cocina
  shape('#ACBEDB', 'M11 30C-4 27 0 9 12 10Q24-5 36 10C48 9 52 27 37 30L36 42H12Z') +
  shape(white, 'M13 27C0 25 2 11 14 13Q24-2 34 13C46 11 48 25 35 27L34 38H14Z') +
  line('#B8CCE3', 3, 'M19 24L20 33M29 24L28 33') +
  line(cherry, 6, 'M13 40H35') + line(red, 3, 'M13 38H35'),

  // Tecnología
  rotate(-8, [ [5, 32, blue, '#225DAC'], [17, 20, gold, orange], [8, 8, red, cherry] ].map(([x,y,fill,shade]) =>
    line(shade, 5, `M${x+5} ${y}v-1m9 0v1m9 0v-1`) +
    shape(shade, `M${x} ${y}h28v12h-28Z`) +
    shape(fill, `M${x} ${y}h23v11h-23Z`) + line('#FFFFFF99', 2, `M${x+3} ${y+3}h10`)
  ).join('')),

  // Naturaleza
  shape('#CA7842', 'M3 43Q24 26 45 43Q24 47 3 43') +
  line(leaf, 4, 'M24 38Q25 21 16 18M23 26Q25 20 32 16') +
  shape(leaf, 'M22 25Q4 29 3 9 24 8 22 25') +
  shape(green, 'M26 21Q21 4 45 3 46 23 26 21') +
  line('#C1EE68', 3, 'M29 17L37 10'),
  drawings[8],
]

export function weeklyIllustration(index) {
  return `<svg viewBox="0 0 48 48" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${weeklyArt[index]}</svg>`
}
