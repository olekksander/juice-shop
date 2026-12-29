import fs from 'node:fs'
import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

export function reportDownload () {
  return (req: Request, res: Response, next: NextFunction) => {
    const reportPath = path.join('reports', String(req.query.file))
    fs.readFile(reportPath, (error, content) => {
      if (error != null) {
        next(error)
        return
      }
      res.type('application/octet-stream').send(content)
    })
  }
}
