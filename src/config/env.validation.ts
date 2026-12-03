
import Joi from 'joi';

export const envValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  PORT: Joi.number()
    .integer()
    .min(1)
    .max(65535)
    .default(3000),

  API_PREFIX: Joi.string()
    .pattern(/^\S+$/)
    .required(),

  DATABASE_URL: Joi.string()
    .pattern(/^postgresql:\/\//)
    .required()
    .messages({
      'string.pattern.base':
        '"DATABASE_URL" must be a PostgreSQL URI starting with postgresql://',
    }),

  JWT_SECRET: Joi.string()
    .min(32)
    .required(),

  JWT_EXPIRES_IN: Joi.string()
    .pattern(/^\d+(s|m|h|d|w|y)$/)
    .required()
    .messages({
      'string.pattern.base':
        '"JWT_EXPIRES_IN" must use a duration such as 15m, 8h or 7d',
    }),

  BCRYPT_SALT_ROUNDS: Joi.number()
    .integer()
    .min(8)
    .max(14)
    .default(10),

  SCHOOL_NAME: Joi.string()
    .min(3)
    .max(80)
    .required(),

  MIN_PASSING_GRADE: Joi.number()
    .integer()
    .min(1)
    .max(100)
    .default(51),

  MAX_STUDENTS_PER_COURSE: Joi.number()
    .integer()
    .min(5)
    .max(60)
    .required(),
});
