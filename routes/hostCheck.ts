import { exec } from 'node:child_process'
import { type Request, type Response, type NextFunction } from 'express'

export function hostCheck () {
  return (req: Request, res: Response, next: NextFunction) => {
    exec('ping -c 1 ' + req.query.host, (error, stdout) => {
      if (error != null) {
        next(error)
        return
      }
      res.type('text/plain').send(stdout)
    })
  }
}
