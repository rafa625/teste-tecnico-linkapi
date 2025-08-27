const { Router } = require('express')

class ProductController {
  constructor ({ ordersService, jwtInterceptor }) {
    this.ordersService = ordersService
    this.jwtInterceptor = jwtInterceptor
  }

  get router () {
    const router = Router()

    router.get(
      '/product/',
      this.listProducts.bind(this)
    )

    router.get(
      '/product/:id',
      this.showProduct.bind(this)
    )

    router.post(
      '/product/',
      this.editProduc.bind(this)
    )

    router.patch(
      '/product/',
      this.updateProcut.bind(this)
    )

    router.delete(
      '/product/',
      this.deleteProduct.bind(this)
    )

    return router
  }

  listProducts ({ body }, res, next) {
    return this.ordersService
      .createCrmOrders(body)
      .then((result) => res.status(201).send(result))
      .catch((err) => next(err))
  }

  showProduct ({ body }, res, next) {
    return this.ordersService
      .createCrmOrders(body)
      .then((result) => res.status(201).send(result))
      .catch((err) => next(err))
  }

  createProduct ({ body }, res, next) {
    return this.ordersService
      .createCrmOrders(body)
      .then((result) => res.status(201).send(result))
      .catch((err) => next(err))
  }

  updateProcut ({ body }, res, next) {
    return this.ordersService
      .createCrmOrders(body)
      .then((result) => res.status(201).send(result))
      .catch((err) => next(err))
  }

  deleteProduct ({ body }, res, next) {
    return this.ordersService
      .createCrmOrders(body)
      .then((result) => res.status(201).send(result))
      .catch((err) => next(err))
  }
}

module.exports = ProductController
