const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const newsRoutes = require("./routes/newsRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const News = require("./models/News");
const { fetchAndSaveNews } = require("./controllers/newsController");
const cors = require("cors");
const { analyzeNews } = require("./controllers/analyzeController");

const app = express();

// Connect Database
connectDB();

// Init Middleware
app.use(cors());
app.use(express.json({ extended: false }));

// Define Routes
app.use("/api/register", authRoutes);
app.use("/api/login", authRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/wishlist", wishlistRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

const analyzeUnprocessedNews = async () => {
  console.log("call");
  try {
    const unprocessedNews = await News.find({ analysis: { $exists: false } });

    if (unprocessedNews.length === 0) {
      console.log("No unprocessed news to analyze.");
      return;
    }

    // Process each article synchronously
    for (const article of unprocessedNews) {
      try {
        console.log(`Starting analysis for article ${article._id}`);
        await analyzeNews(article._id); // Wait for analysis to complete
        console.log(`Finished analysis for article ${article._id}`);
      } catch (error) {
        console.error(`Error analyzing article ${article._id}:`, error.message);
      }
    }
  } catch (error) {
    console.error("Error fetching unprocessed news:", error.message);
  }
};

// Analyze unprocessed news every minute (60 seconds)

console.log(analyzeUnprocessedNews);

// Fetch and save news every minute (60 seconds)
setInterval(async () => {
  try {
    await fetchAndSaveNews();
  } catch (error) {
    console.error("Error fetching and saving news:", error.message);
  }
}, 6000); // 60000 ms = 60 seconds

// Function to analyze unprocessed news articles
setInterval(async () => {
  try {
    await analyzeUnprocessedNews();
  } catch (error) {
    console.error("Error processing news:", error.message);
  }
}, 120000);
