import { neon } from '@neondatabase/serverless';

// Function to check if a string is a valid URL
function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (e) {
    return false;
  }
}

const NullishQueryFunction = async (strings, ...values) => {
  console.warn('No valid DATABASE_URL provided. Returning mock data or empty arrays.');
  return [];
};

NullishQueryFunction.transaction = async (queries) => {
  console.warn('No valid DATABASE_URL provided. Returning mock data or empty arrays for transaction.');
  return queries.map(() => []); // Return an array of empty arrays for each query in the transaction
};

const sql = (() => {
  if (process.env.DATABASE_URL && process.env.DATABASE_URL !== "postgresql://user:password@host:port/database" && isValidUrl(process.env.DATABASE_URL)) {
    return neon(process.env.DATABASE_URL);
  } else {
    return NullishQueryFunction;
  }
})();

export default sql;