import { useState, useEffect } from "react";
import constants, { buildPresenceChecklist } from "../constants.js";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min?url";
import AppHeader from "./components/AppHeader.jsx";
import UploadSection from "./components/UploadSection.jsx";
import LoadingState from "./components/LoadingState.jsx";
import AnalysisResults from "./components/AnalysisResults.jsx";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

function App() {
  const [aiReady, setAiReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [presenceCheckList, setPresenceCheckList] = useState([]);
  const [targetRole, setTargetRole] = useState("Frontend Developer");
  const [targetCompany, setTargetCompany] = useState("");
  const [roleFocus, setRoleFocus] = useState(
    "React, accessibility, responsive UI, performance, design systems",
  );

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.puter?.ai?.chat) {
        setAiReady(true);
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  const extractPDFText = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    const pages = await Promise.all(
      Array.from({ length: pdf.numPages }, (_, i) => pdf.getPage(i + 1)),
    );

    const texts = await Promise.all(
      pages.map(async (page) => {
        const textContent = await page.getTextContent();
        return textContent.items
          .map((item) => ("str" in item ? item.str : ""))
          .join(" ");
      }),
    );

    return texts.join("\n").trim();
  };

  const parseJSONResponse = (reply) => {
    try {
      const match = reply.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : {};
      if (!parsed.overallScore && !parsed.error) {
        throw new Error("Invalid AI Response");
      }
      return parsed;
    } catch (error) {
      throw new Error(`Failed to parse AI Response: ${error.message}`);
    }
  };

  const analyzeResume = async (text) => {
    const prompt = constants.ANALYZE_RESUME_PROMPT.replace(
      "{{TARGET_ROLE}}",
      targetRole || "General frontend role",
    )
      .replace("{{TARGET_COMPANY}}", targetCompany || "Not specified")
      .replace(
        "{{ROLE_FOCUS}}",
        roleFocus || "General resume quality, ATS alignment, and role fit",
      )
      .replace("{{DOCUMENT_TEXT}}", text);
    const response = await window.puter.ai.chat(
      [
        { role: "system", content: "You are an expert resume reviewer..." },
        { role: "user", content: prompt },
      ],
      {
        model: "gpt-4o",
      },
    );
    const result = parseJSONResponse(
      typeof response === "string" ? response : response.message?.content || "",
    );
    if (result.error) throw new Error(result.error);
    return result;
  };

  const reset = () => {
    setUploadedFile(null);
    setAnalysis(null);
    setPresenceCheckList([]);
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file || file.type !== "application/pdf") {
      alert("Please upload PDF File only");
      return;
    }

    setUploadedFile(file);
    setIsLoading(true);
    setAnalysis(null);
    setPresenceCheckList([]);

    try {
      const text = await extractPDFText(file);
      setPresenceCheckList(buildPresenceChecklist(text));
      setAnalysis(await analyzeResume(text));
    } catch (error) {
      alert(`Error: ${error.message}`);
      reset();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-main-gradient p-4 sm:p-6 lg:p-8 flex items-center justify-center">
      <div className="max-w-5xl mx-auto w-full">
        <AppHeader />

        {!uploadedFile && (
          <UploadSection
            aiReady={aiReady}
            onFileUpload={handleFileUpload}
            roleFocus={roleFocus}
            targetCompany={targetCompany}
            targetRole={targetRole}
            onRoleFocusChange={setRoleFocus}
            onTargetCompanyChange={setTargetCompany}
            onTargetRoleChange={setTargetRole}
          />
        )}

        {isLoading && <LoadingState />}

        {analysis && uploadedFile && (
          <AnalysisResults
            analysis={analysis}
            uploadedFile={uploadedFile}
            presenceChecklist={presenceCheckList}
            roleProfile={{
              targetRole,
              targetCompany,
              roleFocus,
            }}
            onReset={reset}
          />
        )}
      </div>
    </div>
  );
}

export default App;
