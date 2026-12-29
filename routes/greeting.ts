import { type Request, type Response } from 'express'

export function greeting () {
  return (req: Request, res: Response) => {
    res.send('<h1>Welcome ' + req.query.name + '</h1>')
  }
}
