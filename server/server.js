// Minimal WebSocket broadcast server using 'ws'
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 3000 });


console.log('WebSocket server running on ws://localhost:3000');


// Each connection will send/receive JSON messages like:
// { type: 'join'|'message', name: 'Alice', text: 'hello', ts: 123456 }


wss.on('connection', function connection(ws) {
ws.on('message', function incoming(raw) {
try {
const msg = JSON.parse(raw);
// attach server timestamp
msg.serverTs = Date.now();
// Broadcast to all connected clients
wss.clients.forEach(function each(client) {
if (client.readyState === WebSocket.OPEN) {
client.send(JSON.stringify(msg));
}
});
} catch (e) {
console.error('Invalid message', e);
}
});


ws.send(JSON.stringify({ type: 'system', text: 'Welcome to Codtech Chat!' }));
});
