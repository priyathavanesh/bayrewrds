const crypto = require("crypto");

exports.handler = async (event, context) => {
  try {
    const customerId = event.queryStringParameters?.customer_id;
    const secret = process.env.BAYREWARDS_HMAC_SECRET;

    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET,OPTIONS"
    };

    // Handle preflight
    if (event.httpMethod === "OPTIONS") {
      return { statusCode: 200, headers };
    }

    // Validate inputs
    if (!customerId) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Missing customer_id" })
      };
    }

    if (!secret) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          error: "Missing HMAC secret. Add BAYREWARDS_HMAC_SECRET in Netlify Environment Variables."
        })
      };
    }

    const hash = crypto
      .createHmac("sha256", secret)
      .update(id:${customerId})
      .digest("hex");

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ hash_id: hash })
    };

  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: "Function crashed", message: err.message })
    };
  }
};
