import { doc, runTransaction, writeBatch, arrayUnion, Timestamp, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";
import type { Estado, Metodo, NuevoPedido } from '../types';

const sufijo = () => Math.random().toString(36).substring(2, 5).toUpperCase();


// Funcion para crear un nuevo pedido y actualizar el contador de folios
export async function crearPedido(datos: NuevoPedido): Promise<string> {
    const contadorRef = doc(db, "counters", "folios");
    const clienteRef = doc(db, "clientes", datos.cliente.telefono);

    // Ejecutar una transacción para asegurar que el contador se actualice correctamente
    return runTransaction(db, async (tx) => {
        const snap = await tx.get(contadorRef);
        const siguiente = (snap.exists() ? snap.data().ultimo : 0) + 1;
        const folio = `DG-${String(siguiente).padStart(4, '0')}-${sufijo()}`;
        // Calcular el total del pedido sumando el precio unitario por la cantidad de cada item
        const total = datos.items.reduce(
            (s, i) => s + i.cantidad * i.precioUnitario, 0,
        );

        tx.set(contadorRef, { ultimo: siguiente });
        tx.set(clienteRef, datos.cliente, { merge: true });
        tx.set(doc(db, "pedidos", folio), {
            ...datos,
            folio,
            estado: 'recibido',
            total,
            pagos: [],
            historial: [{ estado: 'recibido', en: Timestamp.now() }],
            creadoEn: serverTimestamp()
        });

        tx.set(doc(db, 'seguimiento', folio), {
            estado: 'recibido',
            fechaEntrega: datos.fechaEntrega,
        });
        return folio;
    });
}

// Funcion para cambiar el estado de un pedido y actualizar el historial de estados
export async function cambiarEstado(folio: string, estado: Estado) {
    const batch = writeBatch(db);
    // Actualizar el estado del pedido y agregar un nuevo registro al historial
    batch.update(doc(db, "pedidos", folio), {
        estado,
        historial: arrayUnion({ estado, en: Timestamp.now() }),
    });
    batch.update(doc(db, 'seguimiento', folio), { estado });
    await batch.commit();
}

// Funcion para registrar un pago en un pedido y actualizar el historial de pagos
export async function registrarPago(folio: string, monto: number, metodo: Metodo) {
    const batch = writeBatch(db);
    batch.update(doc(db, "pedidos", folio), {
        pagos: arrayUnion({ monto, metodo, en: Timestamp.now() }),
    });
    await batch.commit();
}