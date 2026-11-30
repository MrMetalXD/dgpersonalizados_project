import type { Estado } from '../types';

export const ESTADOS: Estado[] = [
    'recibido', 'diseno', 'esperando_aprobacion', 
    'produccion', 'listo', 'entregado', 'cancelado'
]

export const ETIQUETA: Record<Estado, string> = {
    recibido: 'Recibido',
    diseno: 'Diseño',
    esperando_aprobacion: 'Esperando aprobación',
    produccion: 'En producción',
    listo: 'listo',
    entregado: 'Entregado',
    cancelado: 'Cancelado'
};