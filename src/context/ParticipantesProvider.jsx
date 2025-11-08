import { useReducer, useCallback } from 'react'
import { ParticipantesContext } from './ParticipantesContext'
import { participantesReducer, initialState } from '../reducers/ParticipantesReducer'

//API
const BASE_URL = 'https://backendexamen-production-7356.up.railway.app/api'
const API_URLS = {
  LIST: `${BASE_URL}/participantes`,
  CREATE: `${BASE_URL}/participantes`,
  GET_ONE: (id) => `${BASE_URL}/participantes/${id}`,
  UPDATE: (id) => `${BASE_URL}/participantes/${id}`,
  DELETE: (id) => `${BASE_URL}/participantes/${id}`
}

export function ParticipantesProvider({ children }) {
  const [state, dispatch] = useReducer(participantesReducer, initialState)


  const fetchParticipantes = useCallback(async (search) => {
    dispatch({ type: 'FETCH_START' })
    try {
      const url = search ? `${API_URLS.LIST}?q=${encodeURIComponent(search)}` : API_URLS.LIST
      const res = await fetch(url)
      if (!res.ok) throw new Error('Error al cargar los participantes')
      const json = await res.json()
      if (!json.success) throw new Error(json.message || 'Error al cargar los participantes')
      dispatch({ type: 'FETCH_SUCCESS', payload: json.data })
      return { success: true, data: json.data }
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message })
      return { success: false, error: err.message }
    }
  }, [])

  const addParticipante = useCallback(async (participante) => {
    dispatch({ type: 'FETCH_START' })
    try {
      const res = await fetch(API_URLS.CREATE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(participante)
      })
      if (!res.ok) throw new Error('Error al registrar el participante')
      const json = await res.json()
      if (!json.success) throw new Error(json.message || 'Error al registrar el participante')
      dispatch({ type: 'ADD_PARTICIPANTE', payload: json.data })
      return { success: true, data: json.data }
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message })
      return { success: false, error: err.message }
    }
  }, [])

  const getParticipante = useCallback(async (id) => {
    try {
      const res = await fetch(API_URLS.GET_ONE(id))
      if (!res.ok) {
        if (res.status === 404) throw new Error('Participante no encontrado')
        throw new Error('Error al obtener el participante')
      }
      const json = await res.json()
      if (!json.success) throw new Error(json.message || 'Error al obtener el participante')
      return { success: true, data: json.data }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }, [])

  const contextValue = {
    ...state,
    fetchParticipantes,
    addParticipante,
    getParticipante
  }

  return (
    <ParticipantesContext.Provider value={contextValue}>
      {children}
    </ParticipantesContext.Provider>
  )
}
