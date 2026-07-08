export type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

// Forma de un mensaje tal como lo devuelve el backend
export type BackendMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};
