
import React, { useEffect, useRef, useState } from 'react'


// Simple chat UI. Default export for preview.
export default function App() {
const [name, setName] = useState('Guest' + Math.floor(Math.random() * 1000))
const [connected, setConnected] = useState(false)
const [messages, setMessages] = useState([])
const [text, setText] = useState('')
const wsRef = useRef(null)
const listRef = useRef(null)


useEffect(() => {
// connect on mount
const ws = new WebSocket('ws://localhost:3000')
wsRef.current = ws


ws.addEventListener('open', () => {
setConnected(true)
// announce join
ws.send(JSON.stringify({ type: 'join', name, text: `${name} joined` }))
})


ws.addEventListener('message', (ev) => {
try {
const msg = JSON.parse(ev.data)
setMessages(prev => [...prev, msg])
} catch (e) {
console.error('Invalid msg', e)
}
})


ws.addEventListener('close', () => setConnected(false))
ws.addEventListener('error', () => setConnected(false))


return () => {
if (ws.readyState === WebSocket.OPEN) {
ws.close()
}
}
