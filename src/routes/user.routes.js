const router = require('express').Router()
const User = require('../models/user.model')
const validate = require('../middleware/validate')
const { createUserSchema } = require('../validators/user.validator')

router.get('/', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

router.post('/', validate(createUserSchema), async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({error: err.message});
    }
});

module.exports = router;
