
import * as Joi from 'joi';

export const carSchema = Joi.object({
    brand: Joi.string()
        .min(2)
        .required()
        .messages({
            "string.empty": "Вкажіть бренд автомобіля",
            "string.min": "Бренд повинен бути не менше 2 символів",
        }),
    model: Joi.string()
        .min(1)
        .required()
        .messages({
            "string.empty": "Вкажіть модель автомобіля",
        }),
    year: Joi.number()
        .integer()
        .min(1900)
        .max(new Date().getFullYear())
        .required()
        .messages({
            "number.base": "Рік повинен бути числом",
            "number.min": "Рік не може бути менше 1900",
            "number.max": `Рік не може бути більший за ${new Date().getFullYear()}`,
        }),
    price: Joi.number()
        .min(0)
        .required()
        .messages({
            "number.base": "Ціна повинна бути числом",
            "number.min": "Ціна не може бути від’ємною",
        }),
});


