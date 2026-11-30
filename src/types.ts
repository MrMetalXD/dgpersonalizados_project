import { Timestamp } from "firebase/firestore";

export type Estado = | "recibido" | "diseno" | "esperando_aprobacion"
| "produccion" | "listo" | "entregado" | "cancelado";

export type Metodo = "efectivo" | "transferencia" | "tarjeta";

export interface item {
    producto: string; // taza, lona, camisa, etiqueta....
    cantidad: number;
    precioUnitario: number;
    detalles: Record<string, string | number>; // talla, género, medidas, texto
}

export interface Pago {monto: number; metodo: Metodo; en: Timestamp;}
export interface CambioEstado {estado: Estado; en: Timestamp;}

export interface Pedido {
    folio: string;
    cliente: {nombre: string; telefono: string;}
    estado: Estado;
    diseña: 'cliente' | 'local';
    fechaEntrega: string | null;
    items: item[];
    total: number;
    pagos: Pago[];
    historial: CambioEstado[];
    notas?: string;
    creadoEn: Timestamp;
}

export type NuevoPedido = Pick<Pedido, 'cliente' | 'diseña' | 'fechaEntrega' | 'items' | 'notas'>;