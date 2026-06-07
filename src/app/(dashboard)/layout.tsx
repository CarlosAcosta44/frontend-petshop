import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Navbar } from "@/components/dashboard/Navbar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-50 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden relative">
        {/* Luces de fondo estilo premium */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full filter blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full filter blur-[100px] pointer-events-none"></div>
        
        <Navbar />
        <main className="flex-1 overflow-y-auto p-8 z-10">
          {children}
        </main>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1e293b",
              color: "#f8fafc",
              border: "1px solid #334155",
              borderRadius: "8px",
            },
          }}
        />
      </div>
    </div>
  );
}
