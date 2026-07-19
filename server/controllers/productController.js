const Product = require("../models/Product");
const cloudinary = require("../config/cloudinary");

const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({
        message: " Product not found ",
      });
    }
  } catch (err) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

const createProducts = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;
    let imageUrl = "";
    if (req.file) {
      const result = cloudinary.uploader.upload(req.file.path);
      imageUrl = (await result).secure_url;
    }

    const product = new Product({
      name,
      description,
      price,
      category,
      stock,
      imageUrl,
    });
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { name, description, category, price, stock } = req.body;
    const product = await Product.findById(req.params.id);
    if (product) {
      product.name = name || product.name;
      product.description = description || product.description;
      product.price = price || product.price;
      product.category = category || product.category;
      product.stock = stock || product.stock;

      if(req.file){
        const result = cloudinary.uploader.upload(req.file.path);
        product.imageUrl =  result.secure_url 
      }
      const updateProduct = await product.save();
      res.json(updateProduct);
    }else{
        res.status(404).json({
            message : "Product Not Found"
        })
    }
  } catch (err) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

const deleteProduct = async (req, res) => {
    try{
        const product = await Product.findById();

        if(product){
            // await product.remove();
            await product.deleteOne();
            res.json({
                message : "Product Removed..! "
            })
        }else{
             res.status(404).json({
            message : "Product Not Found"
        })
        }
    }catch(err){
         res.status(500).json({
      message: "Server Error",
    });
    }
}

module.exports = {
  getProducts,
  getProductById,
  createProducts,
  updateProduct,
  deleteProduct,
};
