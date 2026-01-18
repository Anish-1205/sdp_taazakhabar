const News = require("../models/News");

async function analyzeNews(newsId) {
  try {
    const news = await News.findById(newsId);
    if (!news) return;

    const prompt = `do not use chars like *-!@#$^*, strict rules: Requested Details: Related Stock Name: Identify the name of the stock or company related to this news. Recommendation: Determine whether the news suggests to buy, sell, or hold the stock. Reason for Recommendation: Provide the reason or justification for the recommendation. Disclaimer: Include any disclaimer or note related to the recommendation. "${news.content}" Please format your response as follows Stock Name: Recommendation: Reason: Disclaimer:`;

    const data = {
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama3",
      stream: false,
    };

    const response = await fetch("http://127.0.0.1:11434/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      timeout: 120000, // 2 minutes timeout
    });

    const analysis = await response.json();
    console.log("Analysis:", analysis);

    if (
      !analysis.message ||
      !analysis.message.content.includes("Stock Name:") ||
      !analysis.message.content.includes("Recommendation:") ||
      !analysis.message.content.includes("Reason:") ||
      !analysis.message.content.includes("Disclaimer:")
    ) {
      throw new Error("Incomplete response data.");
    }

    // Parse the content of the message
    const parsedContent = analysis.message.content.split("\n");
    const stock = parsedContent
      .find((line) => line.startsWith("Stock Name:"))
      .split(": ")[1];
    const recommendation = parsedContent
      .find((line) => line.startsWith("Recommendation:"))
      .split(": ")[1];
    const reason = parsedContent
      .find((line) => line.startsWith("Reason:"))
      .split(": ")[1];
    const disclaimer = parsedContent
      .find((line) => line.startsWith("Disclaimer:"))
      .split(": ")[1];

    news.analysis = {
      stock,
      recommendation,
      reason,
      disclaimer,
    };
    await news.save();

    console.log("News analyzed and saved successfully");
  } catch (error) {
    console.error(`Error analyzing news: ${error.message}`);
  }
}

module.exports = { analyzeNews };
