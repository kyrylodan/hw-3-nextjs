    export const API_URL = 'http://owu.linkpc.net/carsAPI/v1';

    export const carsService = {
        getAll: async () => {
            const res = await fetch(`${API_URL}/cars`);
            if (!res.ok) throw new Error('Помилка API при отриманні автомобілів');
            return res.json();
        },

        create: async (car: { brand: string; model: string; year: number; price: number }) => {
            const res = await fetch(`${API_URL}/cars`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(car),
            });
            if (!res.ok) throw new Error('Помилка API при створенні автомобіля');
            return res.json();
        },
    };
