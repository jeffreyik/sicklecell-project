"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabaseClient";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

interface Prediction {
  input: string;
  result: string;
  created_at: string;
}

export default function DashboardPage() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);

  // useEffect(() => {
  //   const fetchPredictions = async () => {
  //     const { data, error } = await supabase
  //       .from<Prediction>("predictions")
  //       .select("*")
  //       .order("created_at", { ascending: true });
  //     if (!error && data) setPredictions(data);
  //   };
  //   fetchPredictions();
  // }, []);


  

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 p-6 max-w-4xl mx-auto space-y-6">
        <Card className="shadow-lg rounded-2xl border bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-blue-700">Prediction Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={predictions}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="created_at" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="result" stroke="#1D4ED8" />
              </LineChart>
            </ResponsiveContainer>

            <div className="overflow-x-auto mt-6">
              <table className="min-w-full table-auto border border-gray-200">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="border px-4 py-2 text-left">Input</th>
                    <th className="border px-4 py-2 text-left">Result</th>
                    <th className="border px-4 py-2 text-left">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {predictions.map((p, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="border px-4 py-2">{p.input}</td>
                      <td className="border px-4 py-2">{p.result}</td>
                      <td className="border px-4 py-2">{p.created_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
