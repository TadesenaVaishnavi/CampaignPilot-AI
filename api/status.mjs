export default function handler(req, res) {
  res.status(200).json({
    configured: !!process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_MODEL || 'gemini-flash-latest'
  });
}
