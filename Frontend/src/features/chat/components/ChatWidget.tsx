import { useChatWidget } from "../store/useChatWidget";
import { ChatToggleButton } from "./ChatToggleButton";
import { ChatPanel } from "./ChatPanel";

export const ChatWidget = () => {
  const {
    isOpen,
    setIsOpen,
    messages,
    inputValue,
    setInputValue,
    isStreaming,
    streamingText,
    messagesEndRef,
    inputRef,
    handleSend,
  } = useChatWidget();

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      {isOpen && (
        <ChatPanel
          onClose={() => setIsOpen(false)}
          messages={messages}
          isStreaming={isStreaming}
          streamingText={streamingText}
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSend={handleSend}
          messagesEndRef={messagesEndRef}
          inputRef={inputRef}
        />
      )}

      <ChatToggleButton isOpen={isOpen} onToggle={() => setIsOpen((v) => !v)} />
    </div>
  );
};
