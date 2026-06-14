const { z } = require('zod');

const createUserSchema = z.object({
    name: z
    .string({required_error: 'Name is required'})
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be under 50 characters')
    .trim(),

    email: z
    .string({required_error: "Email is required"})
    .email('Invalid email address')
    .toLowerCase(),
});

module.exports = { createUserSchema };
