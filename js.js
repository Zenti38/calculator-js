const display = document.querySelector('.input')
const number = document.querySelectorAll('.number')
number.forEach((button) => {
  button.addEventListener('click', () => {
    display.value += button.textContent
  })
})
const clearbtn = document.querySelector('.clear')
clearbtn.addEventListener('click', () => {
  display.value = ''
})
const plus = document.querySelector('.plus')
plus.addEventListener('click', () => {
  if (display.value.includes('+')) {
    return
  } else {
    display.value += '+'
    // display.value = display.value + '+'
  }
})
const equal = document.querySelector('.equal')
equal.addEventListener('click', () => {
  display.value = eval(display.value)
})
const minus = document.querySelector('.minus')
minus.addEventListener('click', () => {
  display.value += '-'
})
const multiply = document.querySelector('.multiply')
multiply.addEventListener('click', () => {
  display.value += '*'
})
const divide = document.querySelector('.divide')
divide.addEventListener('click', () => {
  display.value += '/'
})
const Backspace = document.querySelector('.backspace')
Backspace.addEventListener('click', () => {
  display.value = display.value.slice(0, -1)
})

document.addEventListener('keydown', (event) => {
  const key = event.key

  if (key >= '0' && key <= '9') {
    display.value += key
  } else if (key === '+') {
    display.value += '+'
  } else if (key === '-') {
    display.value += '-'
  } else if (key === '*') {
    display.value += '*'
  } else if (key === '/') {
    display.value += '/'
  } else if (event.key === 'Enter' || event.key === '=') {
    try {
      display.value = eval(display.value)
    } catch {
      display.value = 'Error'
    }
  } else if (key === 'Backspace') {
    display.value = display.value.slice(0, -1)
  } else if (key === 'C') {
    display.value = ''
  }
})
