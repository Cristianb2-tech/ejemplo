import { createContext, useContext, useReducer, useEffect } from 'react'
import { loadState, saveState } from '../services/storage'
import { defaultState } from '../data/defaultState'
import { genId } from '../services/utils'

const AppContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return { ...state, ...action.payload }

    case 'ADD_AUDIT': {
      const entry = {
        id: Date.now(),
        user: state.config.adminName,
        accion: action.accion,
        tipo: action.tipo,
        detalle: action.detalle,
        fecha: new Date().toISOString(),
      }
      const auditoria = [entry, ...state.auditoria].slice(0, 200)
      return { ...state, auditoria }
    }

    // ── Ventas ──────────────────────────────────────────────
    case 'REGISTRAR_VENTA': {
      const { items, clienteId, clienteNombre, pago } = action.payload
      const total = items.reduce((s, i) => s + i.precio * i.qty, 0)
      const venta = {
        id: genId('VTA'),
        fecha: new Date().toISOString(),
        clienteId,
        clienteNombre,
        pago,
        items,
        total,
        estado: 'completada',
      }
      // descontar stock
      const productos = state.productos.map((p) => {
        const item = items.find((i) => i.pid === p.id)
        return item ? { ...p, stock: Math.max(0, p.stock - item.qty) } : p
      })
      // actualizar cliente
      const clientes = state.clientes.map((c) =>
        c.id === clienteId
          ? { ...c, totalCompras: (c.totalCompras || 0) + total, numCompras: (c.numCompras || 0) + 1 }
          : c
      )
      return { ...state, ventas: [venta, ...state.ventas], productos, clientes }
    }

    case 'ANULAR_VENTA': {
      const ventas = state.ventas.map((v) =>
        v.id === action.id ? { ...v, estado: 'anulada' } : v
      )
      // devolver stock
      const venta = state.ventas.find((v) => v.id === action.id)
      const productos = state.productos.map((p) => {
        const item = (venta?.items || []).find((i) => i.pid === p.id)
        return item ? { ...p, stock: p.stock + item.qty } : p
      })
      return { ...state, ventas, productos }
    }

    // ── Productos ────────────────────────────────────────────
    case 'GUARDAR_PRODUCTO': {
      const { id, ...data } = action.payload
      if (id) {
        const productos = state.productos.map((p) => (p.id === id ? { ...p, ...data } : p))
        return { ...state, productos }
      }
      const nuevo = { id: genId('PRD'), ...data }
      return { ...state, productos: [...state.productos, nuevo] }
    }

    case 'ELIMINAR_PRODUCTO':
      return { ...state, productos: state.productos.filter((p) => p.id !== action.id) }

    // ── Clientes ─────────────────────────────────────────────
    case 'GUARDAR_CLIENTE': {
      const nuevo = { id: genId('CLI'), ...action.payload, totalCompras: 0, numCompras: 0 }
      return { ...state, clientes: [...state.clientes, nuevo] }
    }

    // ── Configuración ────────────────────────────────────────
    case 'GUARDAR_CONFIG':
      return { ...state, config: { ...state.config, ...action.payload } }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, defaultState)

  // Cargar desde localStorage al montar
  useEffect(() => {
    const saved = loadState()
    if (saved) dispatch({ type: 'LOAD', payload: saved })
  }, [])

  // Guardar en localStorage en cada cambio
  useEffect(() => {
    saveState(state)
  }, [state])

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
