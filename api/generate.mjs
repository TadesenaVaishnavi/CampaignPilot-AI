import { validate, generate } from '../server.mjs';
import { randomUUID } from 'node:crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed'
    });
  }

  let input;

  try {
    input = validate(
      typeof req.body === 'string'
        ? JSON.parse(req.body)
        : req.body
    );
  } catch (error) {
    return res.status(400).json({
      error: error.message
    });
  }

  try {
    const model =
      process.env.GEMINI_MODEL || 'gemini-flash-latest';

    console.log('Campaign generation started:', model);

    const plan = await generate(input, {
      key: process.env.GEMINI_API_KEY,
      model
    });

    console.log('Campaign generation successful');

    return res.status(200).json({
      id: randomUUID(),
      plan,
      model
    });

  } catch (error) {
    console.error('Campaign generation failed:', {
      name: error.name,
      message: error.message,
      status: error.status,
      cause: error.cause?.code
    });

    return res.status(error.status || 502).json({
      error: error.status
        ? error.message
        : 'Campaign generation failed. Check Vercel runtime logs.'
    });
  }
}
