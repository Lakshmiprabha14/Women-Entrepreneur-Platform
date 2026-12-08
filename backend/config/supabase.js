
require('dotenv').config();

const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function testConnection() {
    const { data, error } = await supabase
        .from('entrepreneurs')
        .select('*');

    if (error) {
        console.log('SUPABASE ERROR:', error.message);
    } else {
        console.log('SUPABASE CONNECTED SUCCESSFULLY!');
        console.log('Records:', data);
    }
}

testConnection();

module.exports = supabase;
