import {initialRequests, type MaterialRequest} from './requests'

const storageKey = 'atelier-materiel-demandes-v1'

function isRequest(value: unknown): value is MaterialRequest {
    if (typeof value !== 'object' || value === null) return false
    return 'id' in value && typeof value.id === 'number'
        && Number.isSafeInteger(value.id) && value.id > 0
        && 'item' in value && typeof value.item === 'string'
        && value.item === value.item.trim()
        && value.item.length >= 2 && value.item.length <= 40
        && 'status' in value
        && (value.status === 'pending' || value.status === 'done')
}

export function loadRequests(): MaterialRequest[] {
    try {
        const text = localStorage.getItem(storageKey)
        if (text === null) return initialRequests
        const saved: unknown = JSON.parse(text)
        if (!Array.isArray(saved) || !saved.every(isRequest)) return initialRequests

        const uniqueIds = new Set(saved.map((request) => request.id))
        return uniqueIds.size === saved.length ? saved : initialRequests
    } catch {
        return initialRequests
    }
}

export function saveRequests(requests: MaterialRequest[], onResult: (saved: boolean) => void): void {
    try {
        localStorage.setItem(storageKey, JSON.stringify(requests))
    } catch {
        onResult(false)
        return
    }
    onResult(true)
}
