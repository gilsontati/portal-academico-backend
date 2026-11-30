
import Event from '../models/event.js';

interface EventData {
    title: string;
    description: string;
    location: string;
    date: Date | string;
    image?: string;
}

// Validar os campos
const validateEvent = (data: EventData) => {
    const { title, description, location, date } = data;

    if (!title || typeof title !== 'string' || title.trim().length < 3) {
        throw new Error('O título deve ter pelo menos 3 caracteres.');
    }

    if (!description || typeof description !== 'string' || description.trim().length < 10) {
        throw new Error('A descrição deve ter pelo menos 10 caracteres.');
    }

    if (!location || typeof location !== 'string' || location.trim().length < 3) {
        throw new Error('A localização deve ter pelo menos 3 caracteres.');
    }

    if (!date || isNaN(new Date(date).getTime())) {
        throw new Error('A data do evento é inválida.');
    }
};

// Criar evento
export const createEvent = async (data: EventData) => {
    validateEvent(data);

    return await Event.create({
        ...data,
        title: data.title.trim(),
        description: data.description.trim(),
        location: data.location.trim(),
        date: new Date(data.date)
    });
};

// Listar eventos
export const getEvents = async () => {
    return await Event.find().sort({ date: 1 });
};

// Buscar evento por ID
export const getEvent = async (id: string) => {
    if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
        throw new Error('ID do evento inválido.');
    }

    return await Event.findById(id);
};

// Atualizar evento

export const updateEvent = async (id: string, data: Partial<EventData>) => {
    if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
        throw new Error('ID do evento inválido.');
    }

    const event = await Event.findById(id);

    if (!event) {
        throw new Error('Evento não encontrado.');
    }

    const updatedData: EventData = {
        title: data.title ?? event.title,
        description: data.description ?? event.description,
        location: data.location ?? event.location,
        date: data.date ?? event.date,
        image: data.image ?? event.image ?? undefined
    };

    validateEvent(updatedData);

    return await Event.findByIdAndUpdate(
        id,
        {
            ...updatedData,
            title: updatedData.title.trim(),
            description: updatedData.description.trim(),
            location: updatedData.location.trim(),
            date: new Date(updatedData.date)
        },
        {
            new: true,
            runValidators: true
        }
    );
};


// Eliminar evento
export const deleteEvent = async (id: string) => {
    if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
        throw new Error('ID do evento inválido.');
    }

    const event = await Event.findById(id);

    if (!event) {
        throw new Error('Evento não encontrado.');
    }

    return await Event.findByIdAndDelete(id);
};
