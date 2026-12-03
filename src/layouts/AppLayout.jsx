import { ShieldCheck, Search, FileText, History, Settings } from "lucide-react";

export default function AppLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 flex">

            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 p-5 flex flex-col">

                {/* Logo */}
                <div className="flex items-center gap-3 mb-10">
                    <div className="bg-blue-700 text-white p-2 rounded-xl">
                        <ShieldCheck size={26} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold">EVIDEX</h1>
                        <p className="text-xs text-slate-500">
                            Evidence-based AI
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="space-y-2">

                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 text-blue-700 font-medium">
                        <Search size={20} />
                        Ask EVIDEX
                    </button>

                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100">
                        <FileText size={20} />
                        Document Search
                    </button>

                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100">
                        <History size={20} />
                        History
                    </button>

                </nav>

                {/* Bottom section */}
                <div className="mt-auto">
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100">
                        <Settings size={20} />
                        Settings
                    </button>

                    <div className="mt-5 border-t border-slate-200 pt-4">
                        <p className="text-xs text-slate-400">
                            Trust-aware RAG Framework
                        </p>
                    </div>
                </div>

            </aside>

            {/* Main content */}
            <main className="flex-1 min-w-0">
                {children}
            </main>

        </div>
    );
}
