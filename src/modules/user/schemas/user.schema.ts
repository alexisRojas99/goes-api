const createUser = {
  type: 'object',
  properties: {
    name: {
      type: 'string',
      minLength: 1,
      errorMessage: {
        type: 'The name field must be of type string',
        minLength: 'The name field cannot be empty',
      },
    },
    email: {
      type: 'string',
      format: 'email',
      errorMessage: {
        type: 'The email filed must be of type string',
        format: 'The email filed must be a valid email',
      },
    },
    age: {
      type: 'number',
      minimum: 18,
      errorMessage: {
        type: 'The age field must be of type number',
        minimum: 'The age must be greater than or equal to 18',
      },
    },
  },
  required: ['name', 'email', 'age'],
  errorMessage: {
    required: {
      name: 'The name field is required',
      email: 'The email field is required',
      age: 'The age field is required',
    },
  },
  additionalProperties: false,
};

export { createUser };
