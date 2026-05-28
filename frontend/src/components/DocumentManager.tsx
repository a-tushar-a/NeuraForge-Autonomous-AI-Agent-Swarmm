import { useState, FormEvent } from "react";
import { Document } from "../types";
import { FileText, Plus, Trash2, Database, Upload, AlertCircle, RefreshCw } from "lucide-react";

interface DocumentManagerProps {
  documents: Document[];
  onAddDocument: (doc: Omit<Document, "id" | "createdAt">) => void;
  onDeleteDocument: (id: string) => void;
  onSeedDocuments: () => void;
}

export default function DocumentManager({
  documents,
  onAddDocument,
  onDeleteDocument,
  onSeedDocuments,
}: DocumentManagerProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<Document["category"]>("Strategy");
  const [error, setError] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Please fill out both the document title and content.");
      return;
    }

    onAddDocument({
      title: title.trim(),
      content: content.trim(),
      category,
      size: content.trim().length,
    });

    setTitle("");
    setContent("");
    setCategory("Strategy");
    setError("");
    setIsAdding(false);
  };

  const fileCategories: Array<Document["category"]> = [
    "Strategy",
    "Reference",
    "Competitor",
    "Customer",
    "Other",
  ];

  return (
    <div className="bg-[#16161A] border border-[#2A2A30] rounded-xl p-5 shadow-2xl h-full flex flex-col" id="rag-document-manager">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#2A2A30]">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-emerald-400" />
          <h2 className="text-md font-semibold text-slate-100 font-sans tracking-tight">
            RAG Knowledge Base
          </h2>
        </div>
        <span className="text-xs bg-[#1C1C22] text-slate-300 px-2 py-0.5 rounded-full font-mono">
          {documents.length} Files
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-4 leading-relaxed font-sans">
        Upload or paste custom domain briefs. The Research Agent will draw from this index during the search phase to ground its models on custom contexts.
      </p>

      {/* Action buttons */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer shadow-md shadow-emerald-950"
          id="btn-toggle-add-doc"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Custom Context
        </button>
        {documents.length === 0 && (
          <button
            onClick={onSeedDocuments}
            className="flex items-center gap-1.5 py-1.5 px-3 text-xs font-semibold rounded-lg bg-[#1C1C22] hover:bg-[#2A2A30] text-slate-200 transition-all cursor-pointer border border-[#2A2A30]"
            id="btn-seed-docs"
          >
            <RefreshCw className="w-3 h-3 text-emerald-400 animate-pulse" />
            Seed Demo Files
          </button>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-[#0A0A0C] p-4 rounded-lg border border-[#2A2A30] mb-4 space-y-3 shrink-0">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Document Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Q3 Competitor Assessment"
              className="w-full bg-[#1C1C22] border border-[#2A2A30] rounded p-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-sans"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Document["category"])}
                className="w-full bg-[#1C1C22] border border-[#2A2A30] rounded p-1.5 text-xs text-slate-300 focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                {fileCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end text-[10px] text-slate-500 pb-1.5 justify-end uppercase tracking-wider font-mono">
              Size: {content.length} chars
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Context Body / Text Content
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste custom requirements, metrics, pricing, or target specifications here..."
              rows={4}
              className="w-full bg-[#1C1C22] border border-[#2A2A30] rounded p-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-sans resize-none"
            />
          </div>

          {error && (
            <div className="flex items-start gap-1.5 text-red-400 text-[11px] bg-red-950/30 p-1.5 rounded border border-red-900">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="w-1/2 py-1.5 text-xs text-slate-300 hover:text-white bg-[#1C1C22] hover:bg-[#2A2A30] rounded transition-all cursor-pointer border border-[#2A2A30]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-1/2 py-1.5 text-xs text-white bg-emerald-600 hover:bg-emerald-500 rounded font-semibold transition-all cursor-pointer"
            >
              Upload Context
            </button>
          </div>
        </form>
      )}

      {/* Document list */}
      <div className="flex-1 overflow-y-auto min-h-[150px] space-y-2 pr-1 custom-scrollbar">
        {documents.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-[#2A2A30] rounded-lg bg-[#0A0A0C]/50">
            <FileText className="w-8 h-8 text-slate-700 mb-2" />
            <p className="text-xs font-medium text-slate-400">Knowledge vault empty</p>
            <p className="text-[10px] text-slate-500 mt-1 max-w-[200px]">
              Click Add Context above or use "Seed Demo Files" to load template metrics.
            </p>
          </div>
        ) : (
          documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-start justify-between bg-[#0A0A0C] p-3 rounded-lg border border-[#2A2A30] hover:border-slate-700 group transition-all"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <div className="p-1.5 bg-[#1C1C22] rounded border border-[#2A2A30] shrink-0 text-emerald-400 group-hover:text-emerald-300">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-semibold text-slate-300 truncate group-hover:text-white transition-colors">
                    {doc.title}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-1 font-mono text-[10px] text-slate-500">
                    <span className="bg-[#1C1C22] border border-[#2A2A30] px-1 py-0.2 rounded text-slate-400">
                      {doc.category}
                    </span>
                    <span>•</span>
                    <span>{(doc.size / 1024).toFixed(2)} KB</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onDeleteDocument(doc.id)}
                className="p-1.5 text-slate-600 hover:text-red-400 rounded hover:bg-[#1C1C22] opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                title="Delete document"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
