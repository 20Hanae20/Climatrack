import { Server } from 'socket.io';

export const setupSocket = (io: Server) => {
  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Generic chat/message handler (keeps backward compatibility)
    socket.on('message', (msg: { text: string; senderId: string }) => {
      socket.emit('message', {
        text: `Echo: ${msg.text}`,
        senderId: 'system',
        timestamp: new Date().toISOString(),
      });
    });

    // Presence marking: a student marked presence
    // payload: { studentId, courseId, scheduleId, timestamp }
    socket.on('presence:marked', (payload: any) => {
      console.log('presence:marked', payload);
      // Broadcast to other clients (except sender)
      socket.broadcast.emit('presence:marked', payload);
    });

    // Absence reported by trainer/admin
    // payload: { trainerId, date, reason, notes }
    socket.on('absence:reported', (payload: any) => {
      console.log('absence:reported', payload);
      socket.broadcast.emit('absence:reported', payload);
    });

    // Schedule updated (e.g., after scraping or admin upload)
    // payload: { scheduleId, group, changes }
    socket.on('schedule:updated', (payload: any) => {
      console.log('schedule:updated', payload);
      socket.broadcast.emit('schedule:updated', payload);
    });

    // Chatbot typing indicator
    // payload: { userId, isTyping }
    socket.on('chatbot:typing', (payload: any) => {
      socket.broadcast.emit('chatbot:typing', payload);
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });

    // Send welcome message
    socket.emit('message', {
      text: 'Welcome to WebSocket server!',
      senderId: 'system',
      timestamp: new Date().toISOString(),
    });
  });
};