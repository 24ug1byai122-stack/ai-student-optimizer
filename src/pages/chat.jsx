// ... inside handleSend function ...
// REPLACE the setTimeout mock with this:

try {
  const response = await api.chatWithAI(input); // Call Backend
  setMessages(prev => [...prev, { role: 'ai', text: response.reply }]);
} catch (error) {
  console.error("Chat Error:", error);
}