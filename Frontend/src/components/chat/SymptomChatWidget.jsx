import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router'

import {
    PiCalendarCheckFill,
    PiChats,
    PiClockCounterClockwiseLight,
    PiExclamationMarkFill,
    PiPaperPlaneTiltLight,
    PiPlus,
    PiStarFill,
    PiStethoscopeDuotone,
    PiStethoscopeLight,
    PiTrashDuotone,
    PiX,
} from 'react-icons/pi'
import {
    deleteChatSession,
    getChatSession,
    getChatSessions,
    sendChatMessage,
} from '../../api/chat'
import useAuth from '../../hooks/useAuth'
import { getErrorToast } from '../../utils/getErrorMessage'
import DoctorAvatar from '../doctors/DoctorAvatar'

const QUICK_PROMPTS = [
    'I have a persistent headache and dizziness',
    'I noticed an itchy skin rash on my arms',
    'I have been feeling mild chest tightness',
    'My knee hurts when climbing stairs',
]

// Change to `/booking/${id}` if your router has a dedicated booking page route
const getBookingPath = (doctorId) => `/doctors/${doctorId}`

const DoctorSuggestionCard = ({ doctor, onViewProfile, onBook }) => (
    <div className='rounded-xl border border-base-300 bg-base-100 p-3 transition-all hover:border-primary/40 hover:shadow-sm'>
        <div className='flex items-center gap-3'>
            <Link
                to={`/doctors/${doctor.id}`}
                onClick={onViewProfile}
                className='shrink-0'
            >
                <DoctorAvatar
                    name={doctor.name}
                    imageUrl={doctor.image_url}
                    size='sm'
                />
            </Link>

            <div className='min-w-0 flex-1'>
                <Link
                    to={`/doctors/${doctor.id}`}
                    onClick={onViewProfile}
                    className='block truncate font-outfit text-sm font-bold text-base-content hover:text-primary'
                >
                    {doctor.name}
                </Link>
                <p className='truncate text-xs text-base-content/60'>
                    {doctor.specialty}
                </p>
                <div className='mt-1 flex items-center gap-3 text-[11px] text-base-content/65'>
                    <span className='inline-flex items-center gap-1 font-semibold text-base-content/80'>
                        <PiStarFill size={12} className='text-warning' />
                        {Number(doctor.rating ?? 0).toFixed(1)}
                    </span>
                    {doctor.consultation_fee != null && (
                        <span className='font-outfit font-semibold text-primary'>
                            ৳{Number(doctor.consultation_fee).toFixed(0)}
                        </span>
                    )}
                </div>
            </div>

            <button
                type='button'
                onClick={() => onBook(doctor)}
                className='btn btn-primary btn-xs shrink-0 gap-1 rounded-lg font-outfit'
            >
                <PiCalendarCheckFill size={12} />
                Book
            </button>
        </div>
    </div>
)

export default function SymptomChatWidget() {
    const { user } = useAuth()
    const navigate = useNavigate()

    const [open, setOpen] = useState(false)
    const [showHistory, setShowHistory] = useState(false)

    const [sessionId, setSessionId] = useState(null)
    const [sessions, setSessions] = useState([])
    const [loadingHistory, setLoadingHistory] = useState(false)

    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')
    const [sending, setSending] = useState(false)

    const bottomRef = useRef(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, sending, open])

    const loadSessions = async () => {
        if (!user) return
        setLoadingHistory(true)
        try {
            const data = await getChatSessions()
            setSessions(Array.isArray(data) ? data : [])
        } catch {
            // Ignore if session history cannot be fetched
        } finally {
            setLoadingHistory(false)
        }
    }

    const handleToggleHistory = () => {
        const next = !showHistory
        setShowHistory(next)
        if (next) loadSessions()
    }

    const handleSelectSession = async (id) => {
        setShowHistory(false)
        setSending(true)
        try {
            const data = await getChatSession(id)
            setSessionId(data.id)
            setMessages(
                (data.messages || []).map((msg, idx) => ({
                    id: msg.id ?? `${id}-${idx}`,
                    role: msg.role,
                    content: msg.content,
                    recommended_specialty: msg.recommended_specialty || null,
                    recommended_doctors: msg.recommended_doctors || [],
                    is_emergency: Boolean(msg.is_emergency),
                })),
            )
        } catch (err) {
            toast.error(
                getErrorToast(err, 'this chat', 'Could not load chat history.'),
            )
        } finally {
            setSending(false)
        }
    }

    const handleDeleteSession = async (event, id) => {
        event.stopPropagation()
        try {
            await deleteChatSession(id)
            setSessions((prev) => prev.filter((item) => item.id !== id))
            if (sessionId === id) {
                setSessionId(null)
                setMessages([])
            }
            toast.success('Chat deleted')
        } catch (err) {
            toast.error(
                getErrorToast(err, 'the chat', 'Could not delete chat.'),
            )
        }
    }

    const handleNewChat = () => {
        setSessionId(null)
        setMessages([])
        setShowHistory(false)
    }

    const handleBookDoctor = (doctor) => {
        const targetPath = getBookingPath(doctor.id)
        setOpen(false)

        if (!user) {
            toast('Please sign in to book an appointment')
            navigate('/login', {
                state: { from: { pathname: targetPath } },
            })
            return
        }

        navigate(targetPath)
    }

    const handleSend = async (textToSend) => {
        const trimmed = (textToSend ?? input).trim()
        if (!trimmed || sending) return

        const userMsg = {
            id: `user-${Date.now()}`,
            role: 'user',
            content: trimmed,
        }

        setMessages((prev) => [...prev, userMsg])
        setInput('')
        setShowHistory(false)
        setSending(true)

        try {
            const res = await sendChatMessage({
                message: trimmed,
                session_id: user ? sessionId : null,
            })

            if (user && res.session_id) setSessionId(res.session_id)

            setMessages((prev) => [
                ...prev,
                {
                    id: `assistant-${Date.now()}`,
                    role: 'assistant',
                    content: res.reply,
                    recommended_specialty: res.recommended_specialty || null,
                    recommended_doctors: res.recommended_doctors || [],
                    is_emergency: Boolean(res.is_emergency),
                },
            ])
        } catch (err) {
            const status = err?.response?.status
            if (status === 401) {
                setMessages((prev) => [
                    ...prev,
                    {
                        id: `auth-${Date.now()}`,
                        role: 'assistant',
                        content:
                            'Please sign in to continue chatting with the AI Health Assistant.',
                        needsAuth: true,
                    },
                ])
            } else {
                toast.error(
                    getErrorToast(
                        err,
                        'your message',
                        'Could not get a response right now.',
                    ),
                )
                setMessages((prev) => [
                    ...prev,
                    {
                        id: `err-${Date.now()}`,
                        role: 'assistant',
                        content:
                            'Sorry, I could not process that right now. Please try again in a moment.',
                    },
                ])
            }
        } finally {
            setSending(false)
        }
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        handleSend()
    }

    return (
        <div className='fixed right-4 bottom-4 z-50 font-mulish sm:right-6 sm:bottom-6'>
            {/* Chat Window */}
            {open && (
                <div className='mb-3 flex h-140 max-h-[78vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-2xl sm:w-100'>
                    {/* Header */}
                    <div className='flex shrink-0 items-center justify-between gap-2 border-b border-base-300 bg-primary px-4 py-3.5 text-primary-content'>
                        <div className='flex items-center gap-2.5'>
                            <span className='flex h-9 w-9 items-center justify-center rounded-xl bg-white/15'>
                                <PiStethoscopeLight
                                    size={22}
                                    className='text-base'
                                />
                            </span>
                            <div>
                                <h2 className='font-outfit text-sm font-bold leading-tight'>
                                    AppointEase AI Assistant
                                </h2>
                                <p className='text-[11px] text-primary-content/80'>
                                    Describe symptoms to find the right doctor
                                </p>
                            </div>
                        </div>

                        <div className='flex items-center gap-1'>
                            <button
                                type='button'
                                onClick={handleNewChat}
                                title='New chat'
                                aria-label='New chat'
                                className='btn btn-ghost btn-xs btn-square rounded-lg text-primary-content hover:bg-white/15'
                            >
                                <PiPlus size={15} />
                            </button>
                            {user && (
                                <button
                                    type='button'
                                    onClick={handleToggleHistory}
                                    title='Chat history'
                                    aria-label='Chat history'
                                    className={`btn btn-ghost btn-xs btn-square rounded-lg text-primary-content hover:bg-white/15 ${
                                        showHistory ? 'bg-white/20' : ''
                                    }`}
                                >
                                    <PiClockCounterClockwiseLight size={15} />
                                </button>
                            )}
                            <button
                                type='button'
                                onClick={() => setOpen(false)}
                                aria-label='Close chat'
                                className='btn btn-ghost btn-xs btn-square rounded-lg text-primary-content hover:bg-white/15'
                            >
                                <PiX size={15} />
                            </button>
                        </div>
                    </div>

                    {/* Body: History View OR Messages View */}
                    {showHistory ? (
                        <div className='flex-1 overflow-y-auto bg-base-200/40 p-4'>
                            <div className='mb-3 flex items-center justify-between'>
                                <p className='font-outfit text-xs font-semibold uppercase tracking-wider text-base-content/60'>
                                    Recent Conversations
                                </p>
                                <button
                                    type='button'
                                    onClick={handleNewChat}
                                    className='btn btn-primary btn-xs rounded-lg font-outfit'
                                >
                                    <PiPlus size={12} />
                                    New Chat
                                </button>
                            </div>

                            {loadingHistory ? (
                                <div className='flex justify-center py-10'>
                                    <span className='loading loading-spinner loading-md text-primary' />
                                </div>
                            ) : sessions.length === 0 ? (
                                <p className='py-10 text-center text-sm text-base-content/50'>
                                    No previous conversations yet.
                                </p>
                            ) : (
                                <div className='space-y-2'>
                                    {sessions.map((item) => (
                                        <div
                                            key={item.id}
                                            onClick={() =>
                                                handleSelectSession(item.id)
                                            }
                                            role='button'
                                            tabIndex={0}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter')
                                                    handleSelectSession(item.id)
                                            }}
                                            className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-3 transition-colors ${
                                                sessionId === item.id
                                                    ? 'border-primary bg-primary/10'
                                                    : 'border-base-300 bg-base-100 hover:border-primary/40'
                                            }`}
                                        >
                                            <p className='truncate text-sm font-medium text-base-content'>
                                                {item.title ||
                                                    `Conversation #${item.id}`}
                                            </p>
                                            <button
                                                type='button'
                                                onClick={(e) =>
                                                    handleDeleteSession(
                                                        e,
                                                        item.id,
                                                    )
                                                }
                                                aria-label='Delete conversation'
                                                className='btn btn-ghost btn-xs btn-square rounded-lg text-base-content/50 hover:text-error'
                                            >
                                                <PiTrashDuotone size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className='flex-1 space-y-4 overflow-y-auto bg-base-200/40 p-4'>
                            {messages.length === 0 ? (
                                <div className='space-y-4 py-4'>
                                    <div className='rounded-2xl border border-base-300 bg-base-100 p-4'>
                                        <p className='font-outfit text-sm font-bold text-base-content'>
                                            Hi
                                            {user?.name
                                                ? `, ${user.name.split(' ')[0]}`
                                                : ''}
                                            ! How can I help today?
                                        </p>
                                        <p className='mt-1 text-xs leading-relaxed text-base-content/65'>
                                            Tell me your symptoms or health
                                            concern and I&apos;ll suggest the
                                            right specialty and available
                                            doctors you can book right away.
                                        </p>
                                    </div>

                                    <div className='space-y-2'>
                                        <p className='px-1 font-outfit text-[11px] font-semibold uppercase tracking-wider text-base-content/50'>
                                            Try asking
                                        </p>
                                        <div className='flex flex-wrap gap-2'>
                                            {QUICK_PROMPTS.map((prompt) => (
                                                <button
                                                    key={prompt}
                                                    type='button'
                                                    onClick={() =>
                                                        handleSend(prompt)
                                                    }
                                                    className='rounded-xl border border-base-300 bg-base-100 px-3 py-2 text-left text-xs text-base-content/80 transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-primary'
                                                >
                                                    {prompt}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex flex-col ${
                                            msg.role === 'user'
                                                ? 'items-end'
                                                : 'items-start'
                                        }`}
                                    >
                                        <div
                                            className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                                                msg.role === 'user'
                                                    ? 'rounded-br-sm bg-primary text-primary-content'
                                                    : 'rounded-bl-sm border border-base-300 bg-base-100 text-base-content'
                                            }`}
                                        >
                                            {msg.is_emergency && (
                                                <div className='mb-2.5 flex items-start gap-2 rounded-xl border border-error/30 bg-error/10 p-2.5 text-xs font-medium text-error'>
                                                    <PiExclamationMarkFill
                                                        size={12}
                                                        className='mt-0.5 shrink-0'
                                                    />
                                                    <span>
                                                        These symptoms may
                                                        require urgent care.
                                                        Please contact emergency
                                                        services or visit the
                                                        nearest ER immediately.
                                                    </span>
                                                </div>
                                            )}

                                            <p className='whitespace-pre-wrap'>
                                                {msg.content}
                                            </p>

                                            {msg.needsAuth && (
                                                <div className='mt-2.5 flex flex-wrap gap-2'>
                                                    <Link
                                                        to='/login'
                                                        onClick={() =>
                                                            setOpen(false)
                                                        }
                                                        className='btn btn-primary btn-xs rounded-lg font-outfit'
                                                    >
                                                        Sign in
                                                    </Link>
                                                    <Link
                                                        to='/register'
                                                        onClick={() =>
                                                            setOpen(false)
                                                        }
                                                        className='btn btn-ghost btn-xs rounded-lg border border-base-300 font-outfit'
                                                    >
                                                        Register
                                                    </Link>
                                                </div>
                                            )}

                                            {msg.recommended_specialty && (
                                                <div className='mt-2.5'>
                                                    <span className='inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-2.5 py-1 font-outfit text-[11px] font-semibold text-primary'>
                                                        <PiStethoscopeDuotone
                                                            size={12}
                                                        />
                                                        Suggested:{' '}
                                                        {
                                                            msg.recommended_specialty
                                                        }
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Recommended Doctors List */}
                                        {msg.recommended_doctors?.length >
                                            0 && (
                                            <div className='mt-2 w-full max-w-[94%] space-y-2'>
                                                <p className='px-1 font-outfit text-[11px] font-semibold uppercase tracking-wider text-base-content/50'>
                                                    Recommended Doctors
                                                </p>
                                                {msg.recommended_doctors.map(
                                                    (doctor) => (
                                                        <DoctorSuggestionCard
                                                            key={doctor.id}
                                                            doctor={doctor}
                                                            onViewProfile={() =>
                                                                setOpen(false)
                                                            }
                                                            onBook={
                                                                handleBookDoctor
                                                            }
                                                        />
                                                    ),
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}

                            {sending && (
                                <div className='flex items-start'>
                                    <div className='flex items-center gap-2 rounded-2xl rounded-bl-sm border border-base-300 bg-base-100 px-4 py-3 text-xs text-base-content/60'>
                                        <span className='loading loading-dots loading-xs text-primary' />
                                        <span>
                                            Finding the best doctors for you…
                                        </span>
                                    </div>
                                </div>
                            )}

                            <div ref={bottomRef} />
                        </div>
                    )}

                    {/* Input Bar */}
                    {!showHistory && (
                        <form
                            onSubmit={handleSubmit}
                            className='flex shrink-0 items-center gap-2 border-t border-base-300 bg-base-100 p-3'
                        >
                            <input
                                type='text'
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                disabled={sending}
                                placeholder='Describe your symptoms…'
                                className='w-full rounded-xl border border-base-content/20 bg-base-200/50 px-3.5 py-2.5 text-sm text-base-content outline-none transition-colors placeholder:text-base-content/40 focus:border-primary focus:bg-base-100'
                            />
                            <button
                                type='submit'
                                disabled={sending || !input.trim()}
                                aria-label='Send message'
                                className='btn btn-primary btn-square rounded-xl'
                            >
                                <PiPaperPlaneTiltLight size={14} />
                            </button>
                        </form>
                    )}
                </div>
            )}

            {/* Floating Toggle Button */}
            <button
                type='button'
                onClick={() => setOpen((prev) => !prev)}
                aria-label={
                    open
                        ? 'Close AI health assistant'
                        : 'Open AI health assistant'
                }
                className='btn btn-primary h-14 gap-2.5 rounded-2xl px-5 font-outfit shadow-lg shadow-primary/30 transition-transform hover:scale-[1.03]'
            >
                {open ? (
                    <PiX className='text-lg' />
                ) : (
                    <>
                        <PiChats className='text-lg' />
                        <span className='hidden text-sm font-semibold sm:inline'>
                            Ask AI Doctor Guide
                        </span>
                    </>
                )}
            </button>
        </div>
    )
}
