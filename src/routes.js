import { randomUUID } from 'node:crypto'

import { buildRoutePath } from './utils/build-route-path.js'

import { Database } from './database.js'

const database = new Database()

export const routes = [
  {
    method: 'GET',
    path: buildRoutePath('/tasks'),
    handler: (req, res) => {
      const { search } = req.query

      const decodedSearch = search ? decodeURIComponent(search) : null

      const tasks = database.select(
        'tasks',
        decodedSearch
          ? {
              title: decodedSearch,
              description: decodedSearch,
            }
          : null,
      )

      return res.end(JSON.stringify(tasks))
    },
  },
  {
    method: 'POST',
    path: buildRoutePath('/tasks'),
    handler: (req, res) => {
      const { title, description } = req.body

      const task = {
        id: randomUUID(),
        title,
        description,
        completed_at: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      database.insert('tasks', task)

      return res.writeHead(201).end()
    },
  },
  {
    method: 'PUT',
    path: buildRoutePath('/tasks/:id'),
    handler: (req, res) => {
      const { id } = req.params
      const { title, description } = req.body

      const updatedTask = database.update('tasks', id, {
        title,
        description,
      })

      if (!updatedTask) {
        return res.writeHead(404).end(JSON.stringify({ error: 'Task not found' }))
      }

      return res.writeHead(204).end()
    },
  },
  {
    method: 'PATCH',
    path: buildRoutePath('/tasks/:id/complete'),
    handler: (req, res) => {
      const { id } = req.params

      const updatedTask = database.toggleComplete('tasks', id)

      if (!updatedTask) {
        return res.writeHead(404).end(JSON.stringify({ error: 'Task not found' }))
      }

      return res.writeHead(204).end()
    },
  },
  {
    method: 'DELETE',
    path: buildRoutePath('/tasks/:id'),
    handler: (req, res) => {
      const { id } = req.params

      const deleted = database.delete('tasks', id)

      if (!deleted) {
        return res.writeHead(404).end(JSON.stringify({ error: 'Task not found' }))
      }

      return res.writeHead(204).end()
    },
  },
]
