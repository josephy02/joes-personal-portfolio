// Titles and summaries for cards, article headers and page metadata. The article bodies are in components/articles.
export const articles: Record<string, { headline: string; dek: string }> = {
  "t-mobile": {
    headline: "Customer service you can talk to",
    dek: "Building speech-to-speech customer service and the AI inside the T-Life app, as part of IntentCX.",
  },
  "sk-hynix": {
    headline: "Predicting how much memory an AI model needs",
    dek: "A framework for estimating the memory AI models need for training and serving, from an unpublished paper.",
  },
  "stealth-startup": {
    headline: "Turning cooking videos into recipes made for you",
    dek: "Using what is said, shown and written in a cooking video to build a recipe, then adapting it to the person cooking.",
  },
  "university-of-washington": {
    headline: "Measuring the grains in 3D-printed metal",
    dek: "Computer vision for metal microstructure, in the Integrated Fabrication Lab.",
  },
  hardperf: {
    headline: "Check if it fits before you train it",
    dek: "A command-line tool that estimates the memory a training run will need.",
  },
  vetted: {
    headline: "Is this vendor real, and who says so?",
    dek: "A tool that checks a company against registry records and independent news, and shows its sources.",
  },
}
