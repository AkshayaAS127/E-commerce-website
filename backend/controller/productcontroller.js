const multer = require('multer');
const Product = require('../schema/productschema');


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './upload'); 
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = file.originalname.substring(file.originalname.lastIndexOf('.'));
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({ storage: storage });


const saveProduct = async (req, res) => {
  try {
    const { ProductCategory, Products, Price, Description } = req.body;
    if (!ProductCategory || !Products || !Price || !Description || !req.file) {
      return res.status(400).json({
        message: 'All fields (ProductCategory, Products, Price, Description, Image) are required'
      });
    }

    const product = new Product({
      ProductCategory,
      Products,
      Price,
      Description,
      Image: req.file.filename
    });

    await product.save();

    res.status(200).json({
      message: 'Product added successfully',
      product
    });
  } catch (error) {
    console.error('Save product error:', error);
    res.status(500).json({
      message: error.message || 'Server Error'
    });
  }
};


const findProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({
      message: 'Products fetched successfully',
      sample: products
    });
  } catch (error) {
    console.error('Find products error:', error);
    res.status(500).json({
      message: error.message || 'Server Error'
    });
  }
};


const findProductById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error('Find product by ID error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


const updateProductById = async (req, res) => {
  try {
    let { ProductCategory, Products, Price, Description } = req.body;

   
    if (Price !== undefined) Price = Number(Price);

    const updateData = { ProductCategory, Products, Price, Description };

    Object.keys(updateData).forEach(key => updateData[key] === undefined && delete updateData[key]);

    if (req.file) {
      updateData.Image = req.file.filename;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({
      message: 'Product updated successfully',
      product: updatedProduct
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};


const deleteProductById = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }

  

    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

module.exports = {
  saveProduct,
  findProducts,
  findProductById,
  updateProductById,
  deleteProductById,
  upload
};
