const User = require("../models/User");
const News = require("../models/News");
const sendEmail = require("../utils/email");

exports.getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("wishlist");
    res.json(user.wishlist);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server error");
  }
};

exports.addToWishlist = async (req, res) => {
  const { stock } = req.body;

  try {
    const user = await User.findById(req.user.id);
    user.wishlist.push(stock);
    await user.save();
    res.json(user.wishlist);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server error");
  }
};

exports.removeFromWishlist = async (req, res) => {
  const { stock } = req.params;

  try {
    const user = await User.findById(req.user.id);
    user.wishlist = user.wishlist.filter((item) => item !== stock);
    await user.save();
    res.json(user.wishlist);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server error");
  }
};

exports.notifyUsers = async (news) => {
  try {
    const users = await User.find({ wishlist: news.title });

    users.forEach(async (user) => {
      await sendEmail({
        to: user.email,
        subject: `News Update for ${news.title}`,
        text: `News URL: ${news.url}\n\nRecommendation: ${news.analysis.recommendation}\n\nReason: ${news.analysis.reason}\n\nDisclaimer: ${news.analysis.disclaimer}`,
      });
    });
  } catch (error) {
    console.error(error.message);
  }
};
