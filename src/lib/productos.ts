export interface Campo {
    campo: string;
    label: string;
    tipo: 'text' | 'number' | 'select';
    opciones?: string[]; 
}

const TALLAS = ['2','4','6','8','12','14','XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];

export const PRODUCTOS: Record<string, Campo[]> = {
    Taza: [
        { campo: 'tipo', label: 'Tipo', tipo: 'select', opciones: ['Blanca', 'Mágica','Otra'] },
        { campo: 'texto', label: 'Texto / diseño', tipo: 'text' },
    ],
    Vaso: [
        { campo: 'tipo', label: 'Tipo', tipo: 'text'},
        { campo: 'texto', label: 'Texto / diseño', tipo: 'text' },
    ],
    Camisa: [
        { campo: 'genero', label: 'Género', tipo: 'select', opciones: ['Hombre', 'Mujer', 'Niño', 'Niña'] },
        { campo: 'talla', label: 'Talla', tipo: 'select', opciones: TALLAS },
        { campo: 'color', label: 'Color', tipo: 'text' },
        { campo: 'texto', label: 'Texto / diseño', tipo: 'text' },
    ],
    Lona: [
        { campo: 'ancho', label: 'Ancho (cm)', tipo: 'number' },
        { campo: 'alto', label: 'Alto (cm)', tipo: 'number' },
        { campo: 'texto', label: 'Texto / diseño', tipo: 'text' },
    ],
    'Tarjetas de presentación' : [
        { campo: 'texto', label: 'Datos / diseño', tipo: 'text' },
    ],
    Etiqueta: [
        { campo: 'medida', label: 'Medida (cm)', tipo: 'text' },
        { campo: 'texto', label: 'Texto / diseño', tipo: 'text' },
    ],
    Invitaciones: [
        { campo: 'evento', label: 'Evento', tipo: 'number'},
        { campo: 'texto', label: 'Texto / diseño', tipo: 'text'},
    ],
    Impresiones: [
        { campo: 'paginas', label: 'Páginas', tipo: 'number'},
        { campo: 'color', label: 'Color', tipo: 'select' , opciones: ['Blanco y negro', 'Color']},
    ],
    Otro: [
        { campo: 'descripcion', label: 'Descripcion', tipo: 'text'},
    ]
}