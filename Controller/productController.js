import prisma from "../db/prisma.js";
// สร้างสินค้าใหม่
export const createProduct = async (req, res) => {
  const { product_name, product_type, price, unit } = req.body;
  try {
    const product = await prisma.product.create({
      data: {
        product_name,
        product_type,
        price: parseFloat(price),
        unit,
      },
    });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// อ่านสินค้าทั้งหมด
export const getProducts = async (req, res) => {
  const products = await prisma.product.findMany();
  res.json(products);
};

// แก้ไขสินค้า
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { product_name, product_type, price, unit } = req.body;
  try {
    const product = await prisma.product.update({
      where: { id: Number(id) },
      data: {
        product_name,
        product_type,
        price: parseFloat(price),
        unit,
      },
    });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ลบสินค้า
export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.product.delete({ where: { id: Number(id) } });
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};