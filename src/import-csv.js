import fs from 'node:fs'

import { parse } from 'csv-parse'

const csvPath = new URL('../tasks.csv', import.meta.url)

export async function ImportCSV() {
  const readStream = fs.createReadStream(csvPath)
  const parser = readStream.pipe(parse({ columns: true }))

  for await (const record of parser) {
    try {
      const response = await fetch('http://localhost:3333/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: record.title,
          description: record.description,
        }),
      })

      if (!response.ok) {
        throw new Error(`Error creating task: ${response.status}`)
      }

      console.log(`Created task: ${record.title}`)
    } catch (error) {
      console.error(`Task error ${record.title}`, error)
    }
  }
}

ImportCSV()
