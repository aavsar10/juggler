import { readFileSync } from 'fs'

const kirkify = (a: A[]) => {
  let f = ''
  a.forEach(a => {
    f = f + a.char
  })
  return f
}

interface A {
  char: string
  index: number
}

const inputFile = readFileSync('./input.txt', {
  encoding: 'utf-8'
})

const lines = inputFile.split('\n')

lines.forEach(_line => {
  const line = _line.trim()

  const [content] = line.split('//')

  if (!content) return

  const words: A[][] = content.split(' ').map(word => {
    let newword: A[] = []
    for (let index = 0; index < word.length; index++) {
      newword.push({
        char: word[index],
        index
      } as A)
    }
    return newword
  })

  const juggled = words.map(word => {
    if (word.length <= 3) return kirkify(word)
    let first = word[0]
    let last = word[word.length - 1]
    let middlePart: A[] = []

    for (let i = 1; i < word.length - 1; i++) {
      // @ts-ignore
      const char: A = word[i]
      middlePart.push(char)
    }

    let final = `${first?.char}`

    while (middlePart.length != 0) {
      let random = middlePart[Math.floor(Math.random() * middlePart.length)]
      middlePart = middlePart.filter(char => char != random)

      final = final + random?.char
    }

    final = final + last?.char
    return final
  })

  let result = ''

  juggled.forEach(juggledWord => {
    result = `${result} ${juggledWord}`
  })

  console.log(result)
})
