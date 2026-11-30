
import News from '../models/news.js';

interface NewsData {
    title: string;
    content: string;
    category: string;
    image?: string;
}

// Validar os dados
const validateNews = (data: NewsData) => {
    const { title, content, category, image } = data;

    if (!title || typeof title !== 'string' || title.trim().length < 3) {
        throw new Error('O título deve ter pelo menos 3 caracteres.');
    }

    if (!content || typeof content !== 'string' || content.trim().length < 10) {
        throw new Error('O conteúdo deve ter pelo menos 10 caracteres.');
    }

    if (!category || typeof category !== 'string' || category.trim().length < 3) {
        throw new Error('A categoria deve ter pelo menos 3 caracteres.');
    }

    if (image !== undefined && typeof image !== 'string') {
        throw new Error('A imagem deve ser um endereço válido.');
    }
};

// Criar notícia
export const createNews = async (data: NewsData) => {
    validateNews(data);

    return await News.create({
        ...data,
        title: data.title.trim(),
        content: data.content.trim(),
        category: data.category.trim(),
        image: data.image?.trim()
    });
};

// Listar notícias
export const getNews = async () => {
    const news = await News.find().sort({ createdAt: -1 });

    const BASE_URL = 'http://localhost:3000';

    return news.map(item => {
        const noticia = item.toObject();

        return {
            ...noticia,
            image: noticia.image
                ? noticia.image.startsWith('http')
                    ? noticia.image
                    : `${BASE_URL}${noticia.image.startsWith('/') ? '' : '/'}${noticia.image}`
                : null
        };
    });
};

// Buscar notícia por ID
export const getNewsById = async (id: string) => {
    if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
        throw new Error('ID da notícia inválido.');
    }

    return await News.findById(id);
};

// Atualizar notícia
export const updateNews = async (id: string, data: Partial<NewsData>) => {
    if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
        throw new Error('ID da notícia inválido.');
    }

    const news = await News.findById(id);

    if (!news) {
        throw new Error('Notícia não encontrada.');
    }

    const updatedData: NewsData = {
        title: data.title ?? news.title,
        content: data.content ?? news.content,
        category: data.category ?? news.category,
        image: data.image
    };

    validateNews(updatedData);

    return await News.findByIdAndUpdate(
        id,
        {
            ...data,
            title: updatedData.title.trim(),
            content: updatedData.content.trim(),
            category: updatedData.category.trim(),
            image: updatedData.image?.trim()
        },
        {
            new: true,
            runValidators: true
        }
    );
};

// Eliminar notícia
export const deleteNews = async (id: string) => {
    if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
        throw new Error('ID da notícia inválido.');
    }

    const news = await News.findById(id);

    if (!news) {
        throw new Error('Notícia não encontrada.');
    }

    return await News.findByIdAndDelete(id);
}