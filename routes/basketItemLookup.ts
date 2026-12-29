import { type Request, type Response, type NextFunction } from 'express'
import * as models from '../models/index'

export function basketItemLookup () {
  return (req: Request, res: Response, next: NextFunction) => {
    models.sequelize.query('SELECT * FROM BasketItems WHERE id = ' + req.query.id)
      .then(([items]: any) => {
        res.json(items)
      }).catch((error: Error) => {
        next(error)
      })
  }
}
