
import { Sparkles, ShieldCheck, FileSearch } from "lucide-react";

export default function AnswerPanel({ question }) {
    return (
        <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            {/* Question */}
            <p className="text-sm text-slate-500 mb-2">
                Your question
            </p>

            <h2 className="text-lg font-semibold mb-6">
                {question}
            </h2>

            {/* Answer */}
            <div className="border-t border-slate-200 pt-5">
                <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={20} className="text-blue-700" />

                    <h3 className="font-semibold text-lg">
                        Answer
                    </h3>
                </div>

                <p className="text-slate-600 leading-7">
                    This is a sample answer area for EVIDEX.
                    After backend integration, the answer will be
                    generated using retrieved evidence and checked
                    against supporting sources.
                </p>
            </div>

            {/* Evidence and verification */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="bg-blue-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-blue-700">
                        <ShieldCheck size={18} />
                        <p className="text-sm font-medium">
                            Evidence strength
                        </p>
                    </div>

                    <p className="text-2xl font-bold text-blue-800 mt-3">
                        -- / 100
                    </p>

                    <p className="text-xs text-blue-600 mt-1">
                        Waiting for evidence analysis
                    </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-slate-600">
                        <FileSearch size={18} />
                        <p className="text-sm font-medium">
                            Claim verification
                        </p>
                    </div>

                    <p className="text-2xl font-bold text-slate-700 mt-3">
                        Pending
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                        Claims will be checked using NLI
                    </p>
                </div>

            </div>

            {/* Sources */}
            <div className="mt-6 border-t border-slate-200 pt-5">
                <h3 className="font-semibold mb-3">
                    Evidence sources
                </h3>

                <p className="text-sm text-slate-500">
                    Source links and supporting passages will
                    appear here after search integration.
                </p>
            </div>

            {/* Demo notice */}
            <p className="text-xs text-amber-600 bg-amber-50 rounded-lg p-3 mt-5">
                Frontend preview only. No real search or
                verification has been performed.
            </p>

        </div>
    );
}
