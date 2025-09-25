    'use client';
    import { useForm } from 'react-hook-form';
    import { joiResolver } from '@hookform/resolvers/joi';
    import {carSchema} from "@/schemas/carSchema";
    import {carsService} from "@/services/carService";


    type CarFormValues = {
        brand: string;
        model: string;
        year: number;
        price: number;
    };

    export default function CreateCarPage() {
        const { register, handleSubmit, formState: { errors } } = useForm<CarFormValues>({
            resolver: joiResolver(carSchema),
        });

        const onSubmit = async (data: CarFormValues) => {
            try {
                const result = await carsService.create(data);
                alert('Автомобіль створено!');
                console.log(result);
            } catch (err: any) {
                console.error(err);
                alert('Помилка при створенні автомобіля');
            }
        };

        return (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 max-w-md mx-auto mt-10">
                <div>
                    <label>Бренд:</label>
                    <input {...register('brand')} className="border p-2 w-full" />
                    {errors.brand && <p className="text-red-500">{errors.brand.message}</p>}
                </div>

                <div>
                    <label>Модель:</label>
                    <input {...register('model')} className="border p-2 w-full" />
                    {errors.model && <p className="text-red-500">{errors.model.message}</p>}
                </div>

                <div>
                    <label>Рік:</label>
                    <input type="number" {...register('year')} className="border p-2 w-full" />
                    {errors.year && <p className="text-red-500">{errors.year.message}</p>}
                </div>

                <div>
                    <label>Ціна:</label>
                    <input type="number" {...register('price')} className="border p-2 w-full" />
                    {errors.price && <p className="text-red-500">{errors.price.message}</p>}
                </div>

                <button type="submit" className="bg-blue-500 text-white p-2 rounded">
                    Створити авто
                </button>
            </form>
        );
    }
