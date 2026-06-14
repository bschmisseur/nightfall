const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
        const errors = JSON.parse(result.error.message).map((e) => ({
            field: e.path.join('.'),
            message: e.message,
        }));

    return res.status(400).json({ errors });
    }

    // Replace req.body with the parsed, sanitized data
    req.body = result.data;
    next();
};

module.exports = validate;
