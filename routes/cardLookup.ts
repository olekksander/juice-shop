import { type Request, type Response, type NextFunction } from 'express'
import * as models from '../models/index'

export function cardLookup () {
  return (req: Request, res: Response, next: NextFunction) => {
    models.sequelize.query('SELECT id, fullName FROM Cards WHERE id = ?', { replacements: [String(req.query.id)] })
      .then(([cards]: any) => {
        res.json(cards)
      }).catch((error: Error) => {
        next(error)
      })
  }
}
