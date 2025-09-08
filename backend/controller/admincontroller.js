const Admin = require("../schema/adminschema");

const saveAdmin = async (req, res) => {
  try {
    const data = new Admin({
      Email: req.body.Email,
      Password: req.body.Password,
    });

    await data.save();
    res.status(200).json({
      message: "Admin Registered Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Server Error",
    });
  }
};

const adminLogin = async (req, res) => {
  try {
    const admin = await Admin.findOne({ Email: req.body.Email });
    if (!admin) {
      return res.status(400).json({ message: "Admin email does not match" });
    }
    if (admin.Password !== req.body.Password) {
      return res.status(400).json({ message: "Invalid admin password" });
    }
    return res.status(200).json({
      message: "Admin Login Successful",
      id: admin._id,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
};

module.exports = {
  saveAdmin,
  adminLogin,
};
