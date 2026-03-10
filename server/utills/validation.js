const validate = (validator) => (req, res, next) => {
	const errorMessage = validator(req);

	if (errorMessage) {
		return res.status(400).json({
			success: false,
			message: errorMessage,
		});
	}

	return next();
};

const validateProductPayload = (requireStatus = false) => (req) => {
	const { title, description, priority, status } = req.body;

	if (!title || !description || typeof priority !== "number") {
		return "title, description and numeric priority are required";
	}

	if (requireStatus && typeof status !== "boolean") {
		return "title, description, numeric priority and boolean status are required";
	}

	return null;
};

const validateIdParam = (req) => {
	const id = Number(req.params.id);
	if (!Number.isInteger(id) || id <= 0) {
		return "Valid numeric id param is required";
	}
	return null;
};

module.exports = {
	validate,
	validateProductPayload,
	validateIdParam,
};
