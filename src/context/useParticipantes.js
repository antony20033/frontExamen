import { useContext } from 'react'
import { ParticipantesContext } from './ParticipantesContext'

export function useParticipantes() {
  return useContext(ParticipantesContext)
}