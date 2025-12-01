/** @type {import("drizzle-kit").Config} */
export default {
    schema:"./utils/schema.js",
    dialect:'postgresql',
    dbCredentials: {
        url:'postgresql://neondb_owner:npg_Vkg5y4iurRzo@ep-muddy-wave-adosisin-pooler.c-2.us-east-1.aws.neon.tech/mock-db?sslmode=require&channel_binding=require',
    }
};