const Bag = require("../Models/Bag")
const getAllProductsByUser = async (req, res) => {
    const bag = await Bag.find({ userId: req.user._id }).lean();
    if (!bag)
        res.send("הסל ריק")
    res.json(bag)
}
const addProduct = async (req, res) => {
    const { prodId, amount } = req.body
    if (!prodId)
        return res.status(400).json({ message: 'prodId is requird' })
    const amount2 = amount ? amount : 1
    const bag = await Bag.findOne({ userId: req.user._id, prodId })
    if (!bag) {
        const product = await Bag.create({ userId: req.user._id, prodId,amount:amount2 })
        res.json(product)
    }
    bag.amount = bag.amount + amount2
    await bag.save()
    res.json(bag)
}
const deleteProductFromBag = async (req, res) => {
    const { _id } = req.params
    console.log(_id);

    const bag = await Bag.findById(_id)
    console.log(bag);

    if (!bag)
        return res.status(400).json({ message: 'Product not found' })
    await bag.deleteOne()
    res.send("delete")
}

module.exports = {
    getAllProductsByUser,
    addProduct,
    deleteProductFromBag,
}