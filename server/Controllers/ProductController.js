const Product = require("../Models/Product")
const Bag = require("../Models/Bag")

const getAllProducts = async (req, res) => {
    const products = await Product.find().lean();
    res.json(products)
}
const getAllProductsByCategory = async (req, res) => {
    const { category } = req.params
    const products = await Product.find({ category: category }).lean();
    res.json(products)
}
const getProductById = async (req, res) => {
    const { id } = req.params
    if (!id)
        return res.status(400).json({ message: 'id is requird' })
    const product = await Product.findById(id)
    res.send(product)
}
const createNewProduct = async (req, res) => {
    const { name, imageUrl, price, colors, sale, desc, category } = req.body
    if (!name || !imageUrl || !price ||  !category)
        return res.status(400).json({ message: 'name,imageUrl,price,category are requird' })
    const product = await Product.create({ name, imageUrl, price, colors, sale, desc, category })
    res.send(product)
}
const deleteProduct = async (req, res) => {
    const { _id } = req.params
    console.log(_id)
    const product = await Product.findById(_id)
    if (!product)
        return res.status(400).json({ message: 'Product not found' })
    const bag=await Bag.find({prodId:_id})

    for (let index = 0; index < bag.length; index++) {
       await bag[index].deleteOne()
    }
    console.log(bag);
    await product.deleteOne()
    res.send("delete")
}
const updateProduct = async (req, res) => {
    const { _id, name, imageUrl, price, colors, sale, desc, category } = req.body
    if (!_id)
        return res.status(400).json({ message: 'id is requird' })
    const product = await Product.findById(_id)
    if (!product)
        return res.status(400).json({ message: 'product not found' })
    if (!Array.isArray(colors))
        colors = [colors]
    product.name = name
    product.imageUrl = imageUrl
    product.price = price
    product.colors = colors
    product.sale = sale
    product.desc = desc
    product.category = category
    const updateProduct = await product.save()
    res.send(updateProduct)
}

module.exports = {
    getAllProducts,
    getAllProductsByCategory,
    getProductById,
    createNewProduct,
    deleteProduct,
    updateProduct,
}