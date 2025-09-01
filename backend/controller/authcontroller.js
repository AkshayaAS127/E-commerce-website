const commerce = require("../schema/authschema");


const saveorders = async (req, res) => {
  try {
    const data = new commerce({
      Name: req.body.Name,
      Email: req.body.Email,
      Password: req.body.Password,
      Number: req.body.Number,
      Address: req.body.Address,
    });

    await data.save();
    res.status(200).json({
      message: "Connected Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Server Error",
    });
  }
};


const login = async (req, res) => {
  try {
    const user = await commerce.findOne({ Email: req.body.Email });

    if (!user) {
      return res.status(400).json({ message: "Email does not match" });
    }

    if (user.Password !== req.body.Password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    return res.status(200).json({
      message: "Login Successful",
      id: user._id,
      empstatus: user.empstatus,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
};


const find = async (req, res) => {
  commerce
    .find({})
    .then((result) => {
      res.status(200).json({
        message: "Connected Successfully",
        sample: result,
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error.message || "Server Error" });
    });
};


const getUserById = async (req, res) => {
  const id = req.params.id;
  try {
    const user = await commerce.findById(id).select("-Password"); 
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
};


const updateById = async (req, res) => {
  const id = req.params.id;

  const { Name, Email, Password, Number, Address } = req.body;

  try {
    const updatedUser = await commerce.findByIdAndUpdate(
      id,
      { Name, Email, Password, Number, Address },
      { new: true, runValidators: true }
    ).select("-Password"); 

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Updated Successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
};


const deleteById = async (req, res) => {
  const id = req.params.id;
  try {
    const deleted = await commerce.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server Error" });
  }
};

module.exports = {
  saveorders,
  login,
  find,
  getUserById,
  updateById,
  deleteById,
};

