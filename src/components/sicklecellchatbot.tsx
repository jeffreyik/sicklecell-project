"use client";

import { useState, useEffect, useRef } from "react";
import { Bot, User, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabaseClient";

// Keyword-specific responses
const responseMap: { [key: string]: string } = {
  "sickle cell":
    "🧬 Based on the symptoms, there’s a potential risk of a sickle cell crisis. Please consult a doctor immediately.",
  hiv: "🩺 For HIV guidance, consult a healthcare professional immediately.",
  malaria: "💊 Possible malaria. Please see a healthcare provider.",
};

// Fallback response
const fallbackResponse = (text: string) =>
  `🤖 Thanks for your message! For "${text}", I recommend consulting a healthcare professional.`;

const getResponse = (text: string) => {
  const lowerText = text.toLowerCase();
  for (const key in responseMap) {
    if (lowerText.includes(key)) return responseMap[key];
  }
  return fallbackResponse(text);
};

export default function SickleCellChatbot() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "👋 Hello! I’m your Sickle Cell Assistant. How can I support you today?" },
  ]);
  const [input, setInput] = useState("");
  const [prediction, setPrediction] = useState<string | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Fetch conversation history
  const fetchHistory = async () => {
    const { data, error } = await supabase
      .from("predictions")
      .select("*")
      .order("created_at", { ascending: false });

      console.log(data)

    if (error) console.error("Error fetching history:", error.message);
    else if (data) setHistory(data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Send message
  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);

    const result = getResponse(input);
    const updatedMessages = [...newMessages, { role: "bot", text: result }];
    setMessages(updatedMessages);
    setPrediction(result);

    // Save to Supabase
    const { data: insertedData, error } = await supabase
      .from("predictions")
      .insert([{ input, result }])
      .select();

      console.log(insertedData)

    if (error) console.error("Error saving prediction:", error.message);
    else if (insertedData) setHistory([insertedData[0], ...history]);

    setInput("");

    // Auto-scroll to latest message
    setTimeout(() => {
      chatContainerRef.current?.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 100);
  };

  return (
    <div className="flex flex-col min-h-screen p-6 bg-gray-50">
      <Card className="shadow-xl rounded-2xl border bg-gradient-to-br from-blue-50 to-white max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-blue-700">
            🩺 Sickle Cell Chatbot & Prediction System
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Chat Window */}
          <div
            ref={chatContainerRef}
            className="h-80 overflow-y-auto mb-4 p-3 border rounded-xl bg-white shadow-inner"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-start gap-2 my-2 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "bot" && <Bot className="w-6 h-6 text-blue-600" />}
                <div
                  className={`px-3 py-2 rounded-2xl max-w-[70%] ${
                    msg.role === "bot"
                      ? "bg-blue-100 text-gray-800 shadow-sm"
                      : "bg-blue-600 text-white shadow-md"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.role === "user" && <User className="w-6 h-6 text-gray-600" />}
              </div>
            ))}
          </div>

          {/* Input Section */}
          <div className="flex gap-2 mb-4">
            <Input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about symptoms, prediction, or care..."
              className="flex-1 rounded-full border-gray-300"
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <Button
              onClick={handleSend}
              className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-4"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>

          {/* Prediction Result */}
          {prediction && (
            <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-blue-100 to-blue-50 border-l-4 border-blue-600 shadow">
              <h3 className="font-semibold text-blue-700 mb-1">🔍 Prediction Result:</h3>
              <p className="text-gray-700">{prediction}</p>
            </div>
          )}

          {/* Prediction History Table */}
          <div className="overflow-x-auto mt-6">
            <table className="w-full border-collapse border border-gray-200">
              <thead>
                <tr className="bg-blue-50 text-left">
                  <th className="border p-2">Input</th>
                  <th className="border p-2">Result</th>
                  <th className="border p-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="border p-2">{item.input}</td>
                    <td className="border p-2">{item.result}</td>
                    <td className="border p-2">
                      {new Date(item.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}







