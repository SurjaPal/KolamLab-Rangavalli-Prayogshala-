import { useState, useCallback, useEffect, useRef } from "react";
import {
  CloudUpload,
  CheckCircle2,
  Loader2,
  AlertOctagon,
  Sparkles,
  FileImage,
  UploadCloud,
  Download,
  Scan,
  ChevronDown,
  ChevronUp,
  Network,
  Grid3x3,
  Sparkle,
  BarChart3,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

// --- API RESPONSE TYPE ---
interface AnalysisResponse {
  success: boolean;
  analysis: any;
  variations: string[];
}

export default function Vectorizer() {
  // --- STATES ---
  const [status, setStatus] = useState<
    "idle" | "selected" | "uploading" | "success" | "error"
  >("idle");

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [analysisData, setAnalysisData] = useState<AnalysisResponse | null>(
    null
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // --- CLEAN PREVIEW ---
  const cleanupPreview = () => {
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
      setImagePreviewUrl(null);
    }
  };

  // --- DOWNLOAD SVG ---
  const handleDownload = () => {
    const div = document.getElementById("result");
    const svg = div?.querySelector("svg");
    if (!svg) return;

    const data = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([data], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `kolam_${fileName.replace(/\.[^/.]+$/, "")}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
  };

  // --- HANDLE FILE SELECT ---
  const handleFileSelect = useCallback(
    (file: File | null) => {
      cleanupPreview();

      if (!file || !file.type.startsWith("image/")) {
        setStatus("error");
        setFileName("Invalid file type");
        setSelectedFile(null);
        return;
      }

      setSelectedFile(file);
      setFileName(file.name);
      setImagePreviewUrl(URL.createObjectURL(file));
      setStatus("selected");
    },
    [imagePreviewUrl]
  );

  // --- FILE INPUT CHANGE ---
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    handleFileSelect(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // --- HANDLE IMAGE PASTE ---
  const handlePaste = useCallback(
    (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.includes("image")) {
          const file = items[i].getAsFile();
          if (file) {
            Object.defineProperty(file, "name", {
              value: "pasted_image.png",
            });
            handleFileSelect(file);
            return;
          }
        }
      }
    },
    [handleFileSelect]
  );

  // --- LISTENER FOR PASTE ---
  useEffect(() => {
    const ref = containerRef.current;
    if (ref) ref.addEventListener("paste", handlePaste);
    return () => {
      if (ref) ref.removeEventListener("paste", handlePaste);
      cleanupPreview();
    };
  }, [handlePaste]);

  // --- UPLOAD & VECTORIZE ---
  const handleSubmit = async () => {
    if (!selectedFile) return;

    setStatus("uploading");

    const form = new FormData();
    form.append("file", selectedFile);

    try {
      const res = await fetch("http://localhost:4000/vectorize", {
        method: "POST",
        body: form,
      });

      if (!res.ok) throw new Error(res.statusText);

      const svgText = await res.text();
      const resultDiv = document.getElementById("result");
      if (resultDiv) resultDiv.innerHTML = svgText;

      setSvgContent(svgText);
      setStatus("success");

      setTimeout(() => analyzePattern(svgText), 500);
    } catch (err) {
      setStatus("error");
      setSelectedFile(null);
      cleanupPreview();
    }
  };

  // --- ANALYSIS ---
  const analyzePattern = async (svg?: string | null) => {
    const target = svg || svgContent;
    if (!target) return;

    setIsAnalyzing(true);

    try {
      const res = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          svg_content: target,
          analysis_level: "standard",
        }),
      });

      if (!res.ok) throw new Error(res.statusText);

      const data: AnalysisResponse = await res.json();
      if (!data.success) throw new Error("Analysis failed");

      setAnalysisData(data);
      setShowAnalysis(true);
    } catch (err: any) {
      alert("Pattern analysis failed: " + err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAnalyze = () => analyzePattern(null);

  const getStatusMessage = () => {
    switch (status) {
      case "uploading":
        return "Weaving your pattern into digital threads...";
      case "selected":
        return "Pattern Ready. Press 'Weave' to proceed.";
      case "success":
        return "The Kolam is complete.";
      case "error":
        return "The thread broke. Please try again.";
      default:
        return "Upload or Paste an image to begin weaving";
    }
  };

  const isProcessing = status === "uploading";
  const canSubmit = status === "selected";

  // ---------------------------------------------------------------------------  
  // ---------------------------------------------------------------------------  
  // 🎉 **HERE IS YOUR FULL JSX BLOCK — EXACTLY AS YOU SENT IT**  
  // ---------------------------------------------------------------------------  
  // ---------------------------------------------------------------------------  

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-200 flex items-center justify-center p-6 selection:bg-amber-500/30"
    >
      {/** ALL OF YOUR JSX BELOW IS UNTOUCHED */}
      {/** I JUST INSERTED IT EXACTLY AS YOU SENT */}

      {/* Background Ambient Glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl blur-md pointer-events-none" />

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-2xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl shadow-black/50 overflow-hidden">
        
        {/* ---------------- HEADER ---------------- */}
        <div className="pt-10 pb-8 px-8 text-center border-b border-white/5">
          <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-gradient-to-tr from-amber-500/20 to-transparent border border-amber-500/30">
            <Sparkles className="w-6 h-6 text-amber-400" />
          </div>

          <h1 className="text-4xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-200 to-amber-500 tracking-tight">
            Digital Kolam Weaver
          </h1>

          <p className="mt-3 text-slate-400 font-light text-lg">
            Transform traditional hand-drawn patterns into eternal vectors.
          </p>
        </div>

        {/* ---------------- CONTENT SECTION ---------------- */}
        <div className="p-8 space-y-6">
          
          {/* UPLOAD AREA */}
          <div className="relative group">
            <label
              htmlFor="file-upload"
              className={`
                relative flex flex-col items-center justify-center min-h-[16rem] h-auto 
                rounded-2xl border-2 border-dashed transition-all duration-500 ease-out cursor-pointer p-6
                ${
                  status === "error"
                    ? "border-red-500/50 bg-red-950/10"
                    : status === "success"
                    ? "border-emerald-500/50 bg-emerald-950/10"
                    : status === "selected"
                    ? "border-indigo-500/50 bg-indigo-950/10"
                    : "border-slate-700 bg-slate-900/50 group-hover:border-amber-500/50 group-hover:bg-slate-800/80"
                }
              `}
            >

              {isProcessing && (
                <div className="absolute inset-0 bg-indigo-500/5 animate-pulse rounded-2xl" />
              )}

              <div className="z-10 flex flex-col items-center space-y-4 text-center">
                
                {/* ICON or PREVIEW */}
                <div
                  className={`p-4 rounded-full transition-transform duration-500 ${
                    status === "idle" ? "group-hover:scale-110" : ""
                  } bg-slate-950 shadow-xl border border-slate-800 flex items-center justify-center`}
                >
                  {isProcessing ? (
                    <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
                  ) : status === "success" ? (
                    <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                  ) : status === "error" ? (
                    <AlertOctagon className="w-10 h-10 text-red-400" />
                  ) : status === "selected" && imagePreviewUrl ? (
                    <img
                      src={imagePreviewUrl}
                      alt="Image Preview"
                      className="w-24 h-24 object-contain rounded-lg border border-slate-700"
                    />
                  ) : (
                    <CloudUpload className="w-10 h-10 text-slate-300 group-hover:text-amber-400 transition-colors" />
                  )}
                </div>

                {/* Status text */}
                <div className="space-y-1">
                  <p
                    className={`text-xl font-medium ${
                      status === "success"
                        ? "text-emerald-200"
                        : status === "error"
                        ? "text-red-200"
                        : status === "selected"
                        ? "text-indigo-200"
                        : "text-slate-200"
                    }`}
                  >
                    {getStatusMessage()}
                  </p>

                  {(fileName || status === "idle") && (
                    <div className="flex items-center justify-center space-x-2 text-sm text-slate-500 font-mono py-1 px-3 rounded-full mx-auto w-fit">
                      {status !== "idle" && <FileImage className="w-3 h-3" />}
                      <span>
                        {status === "idle"
                          ? "Paste image anywhere or"
                          : fileName}
                      </span>
                    </div>
                  )}
                </div>

                {/* Idle Hint */}
                {status === "idle" && (
                  <p className="text-sm text-slate-500 group-hover:text-amber-500/70 transition-colors">
                    Click to browse files
                  </p>
                )}
              </div>

              <input
                id="file-upload"
                type="file"
                accept="image/*"
                onChange={handleInputChange}
                disabled={isProcessing}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                ref={fileInputRef}
              />
            </label>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            onClick={handleSubmit}
            disabled={!canSubmit || isProcessing}
            className={`
              w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl 
              font-bold text-lg transition-all duration-300 shadow-lg
              ${
                isProcessing
                  ? "bg-indigo-700/50 text-indigo-300 cursor-not-allowed"
                  : canSubmit
                  ? "bg-amber-600 hover:bg-amber-500 text-slate-900 shadow-amber-500/40"
                  : "bg-slate-700 text-slate-500 cursor-not-allowed shadow-none"
              }
            `}
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Weaving...</span>
              </>
            ) : (
              <>
                <UploadCloud className="w-5 h-5" />
                <span>Weave the Kolam</span>
              </>
            )}
          </button>

          {/* ---------------- RESULT SECTION ---------------- */}
          <div
            className={`transition-all duration-700 ease-in-out overflow-hidden ${
              status === "success"
                ? "opacity-100 max-h-[1000px] pt-4"
                : "opacity-0 max-h-0 pt-0"
            }`}
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-700" />
              <span className="text-amber-500 font-serif italic text-lg">
                The Final Pattern
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-700" />
            </div>

            {/* RENDER SVG */}
            <div
              id="result"
              className="w-full rounded-xl bg-slate-950 border border-slate-800 shadow-inner flex items-center justify-center p-4 min-h-[300px] overflow-y-auto"
            >
              <style>{`
                #result svg {
                  max-width: 100%;
                  height: auto;
                  display: block;
                }
              `}</style>
            </div>

            {/* DOWNLOAD BUTTON */}
            <button
              onClick={handleDownload}
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg bg-emerald-600 hover:bg-emerald-500 text-slate-900 shadow-emerald-500/40 mt-4"
            >
              <Download className="w-5 h-5" />
              <span>Download SVG</span>
            </button>
            <br />
            {/* ANALYZE BUTTON */}
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className={`
                w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-bold text-lg 
                transition-all duration-300 shadow-lg mt-3
                ${
                  isAnalyzing
                    ? "bg-purple-700/50 text-purple-300 cursor-not-allowed"
                    : "bg-purple-600 hover:bg-purple-500 text-slate-900 shadow-purple-500/40"
                }
              `}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Analyzing Pattern...</span>
                </>
              ) : (
                <>
                  <Scan className="w-5 h-5" />
                  <span>Analyze Pattern</span>
                </>
              )}
            </button>
          </div>

          {/* ---------------- ANALYSIS PANEL ---------------- */}
          {analysisData && (
            <div className="mt-6 space-y-4">
              
              {/* Toggle */}
              <button
                onClick={() => setShowAnalysis(!showAnalysis)}
                className="w-full flex items-center justify-between py-3 px-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700 transition-all"
              >
                <span className="text-amber-400 font-semibold text-lg">
                  Analysis Results
                </span>
                {showAnalysis ? (
                  <ChevronUp className="w-5 h-5 text-amber-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-amber-400" />
                )}
              </button>

              {/* When Open */}
              {showAnalysis && (
                <div className="space-y-4 animate-in fade-in duration-500">

                  {/* Graph Topology */}
                  <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-4">
                      <Network className="w-5 h-5 text-indigo-400" />
                      <h3 className="text-indigo-300 font-bold text-lg">
                        Graph Topology
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                      <div className="bg-slate-800/50 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs mb-1">Nodes</p>
                        <p className="text-white font-bold text-2xl">
                          {analysisData.analysis.graph.nodes}
                        </p>
                      </div>

                      <div className="bg-slate-800/50 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs mb-1">Edges</p>
                        <p className="text-white font-bold text-2xl">
                          {analysisData.analysis.graph.edges}
                        </p>
                      </div>

                      <div className="bg-slate-800/50 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs mb-1">Cycles</p>
                        <p className="text-white font-bold text-2xl">
                          {analysisData.analysis.graph.cycles}
                        </p>
                      </div>

                      <div className="bg-slate-800/50 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs mb-1">
                          Components
                        </p>
                        <p className="text-white font-bold text-2xl">
                          {analysisData.analysis.graph.components}
                        </p>
                      </div>
                    </div>

                    <div className="h-48 mt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={[
                            {
                              name: "Nodes",
                              value: analysisData.analysis.graph.nodes,
                              color: "#818cf8",
                            },
                            {
                              name: "Edges",
                              value: analysisData.analysis.graph.edges,
                              color: "#6366f1",
                            },
                            {
                              name: "Cycles",
                              value: analysisData.analysis.graph.cycles,
                              color: "#4f46e5",
                            },
                            {
                              name: "Components",
                              value: analysisData.analysis.graph.components,
                              color: "#4338ca",
                            },
                          ]}
                        >
                          <XAxis dataKey="name" stroke="#94a3b8" />
                          <YAxis stroke="#94a3b8" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1e293b",
                              border: "1px solid #334155",
                              borderRadius: "8px",
                            }}
                          />

                          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                            {[0, 1, 2, 3].map((i) => (
                              <Cell
                                key={`cell-${i}`}
                                fill={
                                  ["#818cf8", "#6366f1", "#4f46e5", "#4338ca"][i]
                                }
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Grid Structure */}
                  {analysisData.analysis.grid.detected && (
                    <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <Grid3x3 className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-emerald-300 font-bold text-lg">
                          Grid Structure
                        </h3>
                      </div>

                      <div className="space-y-3">
                        <div className="bg-slate-800/50 p-3 rounded-lg">
                          <p className="text-slate-400 text-xs mb-1">Type</p>
                          <p className="text-white font-semibold text-lg capitalize">
                            {analysisData.analysis.grid.type}
                          </p>
                        </div>

                        <div className="bg-slate-800/50 p-3 rounded-lg">
                          <p className="text-slate-400 text-xs mb-2">
                            Grid Spacing
                          </p>
                          <p className="text-white font-semibold text-lg mb-2">
                            {analysisData.analysis.grid.spacing.toFixed(1)}px
                          </p>

                          {analysisData.analysis.grid.x_spacing && (
                            <div className="space-y-1 text-xs">
                              <div className="flex justify-between text-slate-400">
                                <span>X-axis:</span>
                                <span className="text-white">
                                  {analysisData.analysis.grid.x_spacing.toFixed(
                                    1
                                  )}
                                  px
                                </span>
                              </div>
                              <div className="flex justify-between text-slate-400">
                                <span>Y-axis:</span>
                                <span className="text-white">
                                  {analysisData.analysis.grid.y_spacing.toFixed(
                                    1
                                  )}
                                  px
                                </span>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="bg-slate-800/50 p-3 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <p className="text-slate-400 text-xs">
                              Confidence Score
                            </p>
                            <p className="text-emerald-400 font-bold">
                              {(
                                analysisData.analysis.grid.confidence * 100
                              ).toFixed(0)}
                              %
                            </p>
                          </div>

                          <div className="w-full bg-slate-700 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-2 rounded-full transition-all duration-500"
                              style={{
                                width: `${
                                  analysisData.analysis.grid.confidence * 100
                                }%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Symmetry */}
                  <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-4">
                    <div className="flex items-center space-x-2 mb-4">
                      <Sparkle className="w-5 h-5 text-amber-400" />
                      <h3 className="text-amber-300 font-bold text-lg">
                        Symmetry Analysis
                      </h3>
                    </div>

                    <div className="space-y-3">
                      <div className="bg-slate-800/50 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs mb-1">
                          Point Group
                        </p>
                        <p className="text-white font-semibold text-xl font-mono">
                          {analysisData.analysis.symmetry.point_group}
                        </p>
                      </div>

                      <div className="bg-slate-800/50 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs mb-1">
                          Rotational Symmetry
                        </p>
                        <p className="text-white font-semibold text-lg">
                          {analysisData.analysis.symmetry.rotational.detected
                            ? `Order ${
                                analysisData.analysis.symmetry.rotational.order
                              } (${
                                360 /
                                analysisData.analysis.symmetry.rotational.order
                              }° rotation)`
                            : "None detected"}
                        </p>
                      </div>

                      {analysisData.analysis.symmetry.reflective &&
                        analysisData.analysis.symmetry.reflective.detected && (
                          <div className="bg-slate-800/50 p-3 rounded-lg">
                            <p className="text-slate-400 text-xs mb-1">
                              Reflective Symmetry
                            </p>
                            <p className="text-white font-semibold text-lg">
                              {
                                analysisData.analysis.symmetry.reflective.axes
                                  .length
                              }{" "}
                              axis/axes detected
                            </p>
                          </div>
                        )}
                    </div>
                  </div>

                  {/* Complexity */}
                  {analysisData.analysis.complexity && (
                    <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <TrendingUp className="w-5 h-5 text-purple-400" />
                        <h3 className="text-purple-300 font-bold text-lg">
                          Pattern Complexity
                        </h3>
                      </div>

                      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                        <div className="bg-slate-800/50 p-2 rounded-lg">
                          <p className="text-slate-400 text-xs mb-1">Entropy</p>
                          <p className="text-white font-bold text-lg">
                            {analysisData.analysis.complexity.entropy.toFixed(
                              2
                            )}
                          </p>
                        </div>

                        <div className="bg-slate-800/50 p-2 rounded-lg">
                          <p className="text-slate-400 text-xs mb-1">
                            Fractal Dim
                          </p>
                          <p className="text-white font-bold text-lg">
                            {analysisData.analysis.complexity.fractal_dimension.toFixed(
                              2
                            )}
                          </p>
                        </div>

                        <div className="bg-slate-800/50 p-2 rounded-lg">
                          <p className="text-slate-400 text-xs mb-1">
                            Symmetry
                          </p>
                          <p className="text-white font-bold text-lg">
                            {(
                              analysisData.analysis.complexity.symmetry_score *
                              100
                            ).toFixed(0)}
                            %
                          </p>
                        </div>
                      </div>

                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart
                            data={[
                              {
                                metric: "Entropy",
                                value: Math.min(
                                  analysisData.analysis.complexity.entropy * 20,
                                  100
                                ),
                              },
                              {
                                metric: "Fractal",
                                value: Math.min(
                                  analysisData.analysis.complexity
                                    .fractal_dimension * 50,
                                  100
                                ),
                              },
                              {
                                metric: "Symmetry",
                                value:
                                  analysisData.analysis.complexity
                                    .symmetry_score * 100,
                              },
                              {
                                metric: "Nodes",
                                value: Math.min(
                                  analysisData.analysis.graph.nodes / 10,
                                  100
                                ),
                              },
                              {
                                metric: "Cycles",
                                value: Math.min(
                                  analysisData.analysis.graph.cycles * 10,
                                  100
                                ),
                              },
                            ]}
                          >
                            <PolarGrid stroke="#475569" />
                            <PolarAngleAxis dataKey="metric" stroke="#94a3b8" />
                            <PolarRadiusAxis stroke="#64748b" />

                            <Radar
                              name="Complexity"
                              dataKey="value"
                              stroke="#a78bfa"
                              fill="#a78bfa"
                              fillOpacity={0.6}
                            />

                            <Tooltip
                              contentStyle={{
                                backgroundColor: "#1e293b",
                                border: "1px solid #334155",
                                borderRadius: "8px",
                              }}
                            />
                          </RadarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  {/* Generated Variations */}
                  {analysisData.variations &&
                    analysisData.variations.length > 0 && (
                      <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-4">
                          <BarChart3 className="w-5 h-5 text-purple-400" />
                          <h3 className="text-purple-300 font-bold text-lg">
                            Generated Variations
                          </h3>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          {analysisData.variations.map((svg, idx) => (
                            <div
                              key={idx}
                              className="bg-slate-950 border border-slate-700 rounded-lg p-3 aspect-square flex items-center justify-center hover:border-purple-500 transition-colors"
                              dangerouslySetInnerHTML={{ __html: svg }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
