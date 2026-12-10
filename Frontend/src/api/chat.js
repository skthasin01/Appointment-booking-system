import client from './client'

// POST /chat/recommend-doctor — symptom triage & doctor recommendations
export const sendChatMessage = async ({ message, session_id = null }) => {
    const { data } = await client.post('/chat/recommend-doctor', {
        message,
        ...(session_id ? { session_id } : {}),
    })
    return data
}

// GET /chat/sessions — logged-in user's chat history
export const getChatSessions = async () => {
    const { data } = await client.get('/chat/sessions')
    return data
}

// GET /chat/sessions/{id} — single conversation messages
export const getChatSession = async (sessionId) => {
    const { data } = await client.get(`/chat/sessions/${sessionId}`)
    return data
}

// DELETE /chat/sessions/{id}
export const deleteChatSession = async (sessionId) => {
    await client.delete(`/chat/sessions/${sessionId}`)
}
