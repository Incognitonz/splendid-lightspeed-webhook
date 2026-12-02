// netlify/functions/fast-override.js
// Stores per-store/register same-day Fast cutoff overrides for the current NZ date.
// Automatically resets the next day because overrides are keyed by today's Pacific/Auckland date.

const overrides = new Map();

function getNzDateString() {
  const now = new Date();
  const nzTime = new Date(now.toLocaleString('en-US', { timeZone: 'Pacific/Auckland' }));
  const y = nzTime.getFullYear();
  const m = String(nzTime.getMonth() + 1).padStart(2, '0');
  const d = String(nzTime.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function pruneOldOverrides(today) {
  for (const [key, val] of overrides.entries()) {
    if (val.date !== today) {
      overrides.delete(key);
    }
  }
}

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  const today = getNzDateString();
  pruneOldOverrides(today);

  if (event.httpMethod === 'GET') {
    const storeKey = (event.queryStringParameters?.storeKey || '').trim().toLowerCase();
    if (storeKey) {
      const entry = overrides.get(storeKey) || null;
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ date: today, storeKey, override: entry })
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        date: today,
        overrides: Object.fromEntries(overrides.entries())
      })
    };
  }

  if (event.httpMethod === 'POST') {
    try {
      const body = JSON.parse(event.body || '{}');
      const storeKey = String(body.storeKey || 'all').trim().toLowerCase();
      const active = Boolean(body.active);
      const reason = String(body.reason || '').trim();

      if (active) {
        const entry = {
          storeKey,
          active: true,
          date: today,
          reason: reason || 'Manual early cutoff',
          updatedAt: new Date().toISOString()
        };
        overrides.set(storeKey, entry);
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ date: today, storeKey, override: entry })
        };
      } else {
        overrides.delete(storeKey);
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ date: today, storeKey, override: null })
        };
      }
    } catch (err) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: err.message })
      };
    }
  }

  return {
    statusCode: 405,
    headers,
    body: JSON.stringify({ error: 'Method not allowed' })
  };
};
