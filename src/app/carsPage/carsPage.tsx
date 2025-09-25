'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import {carsService} from "@/services/carService";

type Car = {
    id: number;
    brand: string;
    model: string;
    year: number;
    price: number;
};

export default function CarsPage() {
    const [cars, setCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const data = await carsService.getAll();
                setCars(data);
            } catch (err: any) {
                console.error(err);
                setError(err.message || 'Помилка при завантаженні автомобілів');
            } finally {
                setLoading(false);
            }
        };

        fetchCars();
    }, []);

    if (loading) return <p className="text-center mt-10">Завантаження...</p>;
    if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

    return (
        <div className="max-w-2xl mx-auto mt-10">
            <h1 className="text-2xl font-bold mb-6">Список автомобілів</h1>
            <Link href="/create-car" className="text-blue-500 underline mb-4 inline-block">
                Додати авто
            </Link>
            {cars.length === 0 ? (
                <p>Автомобілі відсутні.</p>
            ) : (
                <ul className="space-y-4">
                    {cars.map((car) => (
                        <li key={car.id} className="border p-4 rounded shadow-sm">
                            <p><strong>Бренд:</strong> {car.brand}</p>
                            <p><strong>Модель:</strong> {car.model}</p>
                            <p><strong>Рік:</strong> {car.year}</p>
                            <p><strong>Ціна:</strong> {car.price}</p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
