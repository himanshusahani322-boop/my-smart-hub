import { Mic, Phone, Video } from "lucide-react";

function ConversationPanel({ conversations, selectedConversation, selectedConversationId, onSelectConversation, chatInput, onChatInputChange, onChatSend, onStartCall, callState, onCloseCall }) {
  return (
    <section className="tab-panel messages-panel" aria-label="Messaging section">
      <div className="panel-card conversation-list">
        <div className="panel-header">
          <h2>Conversations</h2>
        </div>
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            type="button"
            className={`conversation-item ${selectedConversationId === conversation.id ? "active" : ""}`}
            onClick={() => onSelectConversation(conversation.id)}
          >
            <div>
              <strong>{conversation.name}</strong>
              <p>{conversation.type === "group" ? "Group" : "Direct"}</p>
            </div>
            <span className={`status-badge ${conversation.online ? "online" : ""}`}>{conversation.unread}</span>
          </button>
        ))}
      </div>

      <div className="panel-card chat-panel">
        <div className="panel-header">
          <h2>{selectedConversation?.name}</h2>
          <div className="call-actions">
            <button type="button" className="ghost-btn small" onClick={() => onStartCall("audio")}>
              <Mic size={14} /> Audio
            </button>
            <button type="button" className="ghost-btn small" onClick={() => onStartCall("video")}>
              <Video size={14} /> Video
            </button>
          </div>
        </div>

        <div className="chat-window">
          {selectedConversation?.messages.map((message, index) => (
            <div className={`chat-bubble ${message.author === "You" ? "mine" : ""}`} key={`${selectedConversation.id}-${index}`}>
              <strong>{message.author}</strong>
              <p>{message.text}</p>
            </div>
          ))}
        </div>

        <form className="comment-form" onSubmit={onChatSend}>
          <input
            value={chatInput}
            onChange={(event) => onChatInputChange(event.target.value)}
            placeholder={`Message ${selectedConversation?.name}`}
            aria-label="Chat input"
          />
          <button type="submit" aria-label="Send chat message">
            Send
          </button>
        </form>

        {callState.open && (
          <div className="call-room" aria-label="Call interface">
            <div className="call-room-header">
              <div>
                <strong>{callState.mode === "video" ? "Video call" : "Audio call"} ready</strong>
                <p>Enterprise-grade room • encrypted</p>
              </div>
              <button type="button" onClick={onCloseCall}>
                Close
              </button>
            </div>
            <div className="call-screen">
              <div className="call-spotlight">
                {callState.mode === "video" ? "Live video stream" : "Live audio room"}
              </div>
              <div className="call-controls">
                <button type="button">
                  <Mic size={14} /> Mute
                </button>
                <button type="button">
                  <Phone size={14} /> Switch
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ConversationPanel;
