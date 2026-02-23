import fs from 'node:fs/promises'

import { normalizeText } from './utils/normalize-text.js'

const databasePath = new URL('../db.json', import.meta.url)

export class Database {
  #database = {}

  constructor() {
    fs.readFile(databasePath, 'utf8')
      .then((data) => {
        this.#database = JSON.parse(data)
      })
      .catch(() => {
        this.#persist()
      })
  }

  #persist() {
    fs.writeFile(databasePath, JSON.stringify(this.#database))
  }

  select(table, search) {
    let data = this.#database[table] ?? []

    if (search) {
      data = data.filter((row) => {
        return Object.entries(search).some(([key, value]) => {
          if (!row[key]) return false

          const rowValue = normalizeText(String(row[key]))
          const searchValue = normalizeText(String(value))

          const words = searchValue.split(' ')
          return words.every((word) => rowValue.includes(word))
        })
      })
    }

    return data
  }

  insert(table, data) {
    if (Array.isArray(this.#database[table])) {
      this.#database[table].push(data)
    } else {
      this.#database[table] = [data]
    }

    this.#persist()

    return data
  }

  update(table, id, data) {
    const tableData = this.#database[table] ?? []

    const rowIndex = tableData.findIndex((row) => row.id === id)

    if (rowIndex === -1) {
      return null
    }

    const existingTask = tableData[rowIndex]

    const updatedTask = {
      ...existingTask,
      ...data,
      updated_at: new Date().toISOString(),
    }

    tableData[rowIndex] = updatedTask

    this.#persist()

    return updatedTask
  }

  toggleComplete(table, id) {
    const tableData = this.#database[table] ?? []

    const rowIndex = tableData.findIndex((row) => row.id === id)

    if (rowIndex === -1) {
      return null
    }

    const existingTask = tableData[rowIndex]

    const isCompleted = !!existingTask.completed_at

    const updatedTask = {
      ...existingTask,
      completed_at: isCompleted ? null : new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    tableData[rowIndex] = updatedTask

    this.#persist()

    return updatedTask
  }

  delete(table, id) {
    const tableData = this.#database[table] ?? []

    const rowIndex = tableData.findIndex((row) => row.id === id)

    if (rowIndex === -1) {
      return false
    }

    tableData.splice(rowIndex, 1)
    this.#persist()

    return true
  }
}
