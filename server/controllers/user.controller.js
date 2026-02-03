import User from "../models/user.model.js";
import bcrypt from 'bcrypt'

export const signin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: email }).select("+password");
        if (!user) return res.status(401).json({ message: "User N/A ,Please ! register" });
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: "Enter a valid password" });
        const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "3d" });
        res.cookies("token", token);
        return res.status(200).json({ message: "SignIn Successfull", token: token });
    } catch (err) {
        return res.status(401).json({ messsage: "Error while Login" })
    }
}

export const registerUser = async (req, res) => {
    try {
        const { name, email, password, description, image } = req.body;

        const salt = bcrypt.genSalt(10);

        const hashedPass = bcrypt.hash(password, salt);

        const user = await User.create({
            name, email, password: hashedPass, description, image
        })

        const token =await jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "3d" });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 3 * 24 * 60 * 60 * 1000,
        });

        res.status(200).json({ message: "User registered Sucessfully", token });

    } catch (err) {
        return res.status(401).json({ message: "Signup Error" })
    }
}


export const updateUser = async (req, res) => {
  try {
    const { description, image } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id, 
      {
        description,
        image,
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "User updated successfully",
      user,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {

    const user = await User.findByIdAndDelete(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    //Optional: delete all notes of the user
    await Note.deleteMany({ user: req.user._id });

    //Clear auth cookie
    res.clearCookie("token");

    return res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: "User could not be deleted",
    });
  }
};

export const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select("-password"); //exclude password
        if (!user) return res.status(404).json({ message: "User not found" });
        return res.status(200).json(user);
    } catch (err) {         
        return res.status(500).json({ message: "Error while fetching user data" })
    }   
}