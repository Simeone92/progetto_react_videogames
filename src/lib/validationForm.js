import { z } from 'zod';

const onlyLettersRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
const usernameRegex = /^(?=.*[A-Za-z])[A-Za-z0-9]+$/;

export const RegisterSchema = z.object({
  email: z.string()
    .nonempty("L'email è obbligatoria")
    .email("Email non valida"),
  password: z.string()
    .nonempty("La password è obbligatoria")
    .min(6, "La password deve contenere almeno 6 caratteri"),

  firstName: z.string()
    .nonempty("Il nome è obbligatorio")
    .regex(onlyLettersRegex, "Il nome può contenere solo lettere"),

  lastName: z.string()
    .nonempty("Il cognome è obbligatorio")
    .regex(onlyLettersRegex, "Il cognome può contenere solo lettere"),

  username: z.string()
    .nonempty("Lo username è obbligatorio")
    .min(3, "Lo username deve avere almeno 3 caratteri")
    .regex(usernameRegex, "Lo username deve contenere almeno una lettera e può contenere numeri"),
});

export const LoginSchema = z.object({
  email: z.string().email({ message: 'Email non valida' }),
  password: z.string().min(1, { message: 'La password è obbligatoria' }),
});

export function getErrors(zodError) {
  const errors = {};
  zodError.errors.forEach((err) => {
    if (err.path[0]) {
      errors[err.path[0]] = err.message;
    }
  });
  return errors;
}

export function validateField(schema, field, value) {
  try {
    schema.pick({ [field]: true }).parse({ [field]: value });
    return '';
  } catch (error) {
    return error.errors?.[0]?.message || 'Campo non valido';
  }
}