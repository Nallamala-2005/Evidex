import AnswerPanel from "./AnswerPanel";
import { useState } from "react";
import {
    Globe,
    FileSearch,
    ArrowUp,
    Upload,
    Sparkles,
} from "lucide-react";

export default function SearchPanel() {
    const [mode, setMode] = useState("web");
    const [question, setQuestion] = useState("");
    const [file, setFile] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [submittedQuestion, setSubmittedQuestion] = useState("");
    function handleSubmit() {
        if (!question.trim()) {
            alert("Please enter your question.");
            return;
        }

        if (mode === "document" && !file) {
            alert("Please upload a PDF document.");
            return;
        }

        setSubmittedQuestion(question);
        setShowResult(true);
    }


    return (
        <div className="mt-12 max-w-3xl mx-auto">

            {/* Search mode selector */}
            <div className="grid grid-cols-2 gap-3 mb-5">

                <button
                    onClick={() => setMode("web")}
                    className={`p-4 rounded-2xl border text-left transition ${mode === "web"
                        ? "border-blue-600 bg-blue-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                >
                    <Globe
                        className={`mb-3 ${mode === "web" ? "text-blue-700" : "text-slate-500"
                            }`}
                        size={24}
                    />

                    <h3 className="font-semibold">Web Intelligence</h3>

                    <p className="text-sm text-slate-500 mt-1">
                        Search trusted web sources
                    </p>
                </button>

                <button
                    onClick={() => setMode("document")}
                    className={`p-4 rounded-2xl border text-left transition ${mode === "document"
                        ? "border-blue-600 bg-blue-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                >
                    <FileSearch
                        className={`mb-3 ${mode === "document" ? "text-blue-700" : "text-slate-500"
                            }`}
                        size={24}
                    />

                    <h3 className="font-semibold">Document Intelligence</h3>

                    <p className="text-sm text-slate-500 mt-1">
                        Ask questions from PDFs
                    </p>
                </button>

            </div>

            {/* Question input */}
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4">

                {mode === "document" && (
                    <label className="flex items-center gap-3 p-3 mb-3 rounded-xl border border-dashed border-slate-300 cursor-pointer hover:bg-slate-50">
                        <Upload size={20} className="text-blue-700" />

                        <div className="flex-1">
                            <p className="text-sm font-medium">
                                {file ? file.name : "Upload your PDF"}
                            </p>

                            <p className="text-xs text-slate-500">
                                PDF files only
                            </p>
                        </div>

                        <input
                            type="file"
                            accept=".pdf,application/pdf"
                            className="hidden"
                            onChange={(event) => {
                                const selectedFile = event.target.files?.[0];

                                if (selectedFile && selectedFile.type === "application/pdf") {
                                    setFile(selectedFile);
                                } else if (selectedFile) {
                                    alert("Please select a PDF file.");
                                }
                            }}
                        />
                    </label>
                )}

                <textarea
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder={
                        mode === "web"
                            ? "Ask a question about anything..."
                            : "Ask a question about your document..."
                    }
                    rows={3}
                    className="w-full resize-none outline-none text-slate-800 placeholder:text-slate-400"
                />

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Sparkles size={16} />
                        Evidence-backed answers
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="bg-blue-700 hover:bg-blue-800 text-white rounded-xl px-4 py-2 flex items-center gap-2 text-sm font-medium"
                    >
                        Search
                        <ArrowUp size={18} />
                    </button>

                </div>

            </div>

            <p className="text-center text-xs text-slate-400 mt-4">
                EVIDEX evaluates evidence to help reduce unsupported answers.
            </p>
            {showResult && (
                <AnswerPanel question={submittedQuestion} />
            )}
        </div>
    );
}
