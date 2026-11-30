
import Course from '../models/course.js';

interface CourseData {
    name: string;
    description: string;
    duration: string;
    degree: string;
    image?: string;
    teacher: string;
    price: number;
}

// Validar os campos
const validateCourse = (data: CourseData) => {
    const { name, description, duration, degree, teacher, price } = data;

    if (!name || typeof name !== 'string' || name.trim().length < 3) {
        throw new Error('O nome do curso deve ter pelo menos 3 caracteres.');
    }

    if (!description || typeof description !== 'string' || description.trim().length < 10) {
        throw new Error('A descrição deve ter pelo menos 10 caracteres.');
    }

    if (!duration || typeof duration !== 'string') {
        throw new Error('A duração do curso é obrigatória.');
    }

    if (!degree || typeof degree !== 'string') {
        throw new Error('O grau académico é obrigatório.');
    }

    if (!teacher || typeof teacher !== 'string' || teacher.trim().length < 3) {
        throw new Error('O nome do professor deve ter pelo menos 3 caracteres.');
    }

    if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
        throw new Error('O preço deve ser um número válido e não negativo.');
    }
};

// Criar curso
export const createCourse = async (data: CourseData) => {
    validateCourse(data);

    return await Course.create({
        ...data,
        name: data.name.trim(),
        description: data.description.trim(),
        duration: data.duration.trim(),
        degree: data.degree.trim(),
        teacher: data.teacher.trim(),
        image: data.image
    });
};

// Listar cursos
export const getCourses = async () => {
    return await Course.find().sort({ createdAt: -1 });
};

// Buscar curso por ID
export const getCourse = async (id: string) => {
    if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
        throw new Error('ID do curso inválido.');
    }

    return await Course.findById(id);
};

// Atualizar curso
export const updateCourse = async (id: string, data: Partial<CourseData>) => {
    if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
        throw new Error('ID do curso inválido.');
    }

    const course = await Course.findById(id);

    if (!course) {
        throw new Error('Curso não encontrado.');
    }

    const updatedData = {
        ...course.toObject(),
        ...data
    };

    validateCourse(updatedData);

    return await Course.findByIdAndUpdate(
        id,
        {
            ...data,
            name: updatedData.name.trim(),
            description: updatedData.description.trim(),
            duration: updatedData.duration.trim(),
            degree: updatedData.degree.trim(),
            teacher: updatedData.teacher.trim()
        },
        {
            new: true,
            runValidators: true
        }
    );
};

// Eliminar curso
export const deleteCourse = async (id: string) => {
    if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
        throw new Error('ID do curso inválido.');
    }

    const course = await Course.findById(id);

    if (!course) {
        throw new Error('Curso não encontrado.');
    }

    return await Course.findByIdAndDelete(id);
};
