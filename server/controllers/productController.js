import Product from "../models/Product.js"
import cloudinary from "../config/cloudinary.js"



export const addProduct = async (req, res) => {
    try {
        const { image, name, company, sellingPrice, oldPrice, size, category } = req.body

        if (!image?.url || !image?.public_id)
            return res.status(400).json({ success: false, message: "product image is required" })
        const product = await Product.create({
            image: { url: image.url, public_id: image.public_id },
            name,
            company,
            sellingPrice,
            oldPrice,
            size,
            category

        })

        res.status(201).json({ success: true, message: "Product created successfully", product })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const getProducts = async (req, res) => {
    try {

        const { category } = req.query
        const filter = category ? { category } : {}
        const product = await Product.find(filter);
        res.status(200).json({ success: true, count: product.length, product })

    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const getProduct = async (req, res) => {

    try {
        const product = await Product.findeById(req.params.id)
        if (!product)
            return res.status(404).json({ success: false, message: "product not found" })
        res.status(200).json({ success: true, product })

    } catch (error) {

        res.status(500).json({ success: false, message: error.message })

    }



}

export const updateProduct = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product)
            return res.status(404).json({ success: false, massege: "product not found" })

        const { image, name, company, sellingPrice, oldPrice, size, category } = req.body;

        let oldImagePublicId = null

        if (image?.url && image.public_id && image.public_id !== product.image.public_id) {
            oldImagePublicId = product.image.public_id;
            product.image = { url: image.url, public_id: image.public_id }
        }

        if (name) product.name = name
        if (company) product.company = company
        if (sellingPrice !== undefined) product.sellingPrice = sellingPrice
    } catch (error) {

    }
}