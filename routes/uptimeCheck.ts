import { execFile } from 'node:child_process'
import { type Request, type Response, type NextFunction } from 'express'

export function uptimeCheck () {
  return (req: Request, res: Response, next: NextFunction) => {
    execFile('/usr/bin/uptime', [], (error, stdout) => {
      if (error != null) {
        next(error)
        return
      }
      res.type('text/plain').send(stdout)
    })
  }
}
