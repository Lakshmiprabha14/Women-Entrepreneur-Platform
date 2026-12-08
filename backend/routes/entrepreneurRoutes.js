
const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

// CREATE - Add entrepreneur
router.post('/', async (req, res) => {
    try {
        const { owner_name, business_name, email, category, description, contact } = req.body;

        const { data, error } = await supabase
            .from('entrepreneurs')
            .insert([{
                owner_name,
                business_name,
                email,
                category,
                description,
                contact
            }])
            .select();

        if (error) throw error;

        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// READ - Get all entrepreneurs + Search
router.get('/', async (req, res) => {
    try {
        const { search } = req.query;

        let query = supabase
            .from('entrepreneurs')
            .select('*')
            .order('created_at', { ascending: false });

        if (search) {
            query = query.or(
                `owner_name.ilike.%${search}%,business_name.ilike.%${search}%,category.ilike.%${search}%`
            );
        }

        const { data, error } = await query;

        if (error) throw error;

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// UPDATE - Edit entrepreneur
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from('entrepreneurs')
            .update(req.body)
            .eq('id', id)
            .select();

        if (error) throw error;

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE - Remove entrepreneur
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const { error } = await supabase
            .from('entrepreneurs')
            .delete()
            .eq('id', id);

        if (error) throw error;

        res.json({ message: 'Entrepreneur deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
