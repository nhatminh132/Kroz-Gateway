"use client"

import { useState } from "react"
import { Footer } from "@/components/kinetic/footer"

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState<"curl" | "javascript" | "python">("curl")

  return (
    <main className="min-h-screen bg-background text-foreground pt-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-20 md:py-32">
        {/* Hero */}
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-4">
            Documentation
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground uppercase tracking-wide">
            Everything you need to integrate Kroz Gateway
          </p>
        </div>

        {/* Quick Start */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-8 text-accent">
            Quick Start
          </h2>
          
          <div className="space-y-6">
            <div className="border-2 border-border p-6 md:p-8">
              <span className="text-accent text-xl font-bold uppercase mb-3 block">Step 1</span>
              <p className="text-xl font-bold uppercase">
                Create account & get token
              </p>
              <p className="text-muted-foreground mt-2">
                Sign up at <span className="text-accent">/register</span> and generate your access token from the dashboard.
              </p>
            </div>

            <div className="border-2 border-border p-6 md:p-8">
              <span className="text-accent text-xl font-bold uppercase mb-3 block">Step 2</span>
              <p className="text-xl font-bold uppercase">
                Add authorization header
              </p>
              <p className="text-muted-foreground mt-2">
                Include your token in every request:
              </p>
              <pre className="mt-4 p-4 bg-background border border-border text-accent overflow-x-auto text-sm">
{`Authorization: Bearer YOUR_TOKEN`}
              </pre>
            </div>

            <div className="border-2 border-border p-6 md:p-8">
              <span className="text-accent text-xl font-bold uppercase mb-3 block">Step 3</span>
              <p className="text-xl font-bold uppercase">
                Send requests
              </p>
              <p className="text-muted-foreground mt-2">
                POST to the gateway endpoint:
              </p>
              <pre className="mt-4 p-4 bg-background border border-border text-accent overflow-x-auto text-sm">
{`POST https://kroz-gateway.vercel.app/api/chat`}
              </pre>
            </div>
          </div>
        </section>

        {/* API Reference */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-8 text-accent">
            API Reference
          </h2>
          
          <div className="border-2 border-border p-6 md:p-8 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-accent text-accent-foreground px-3 py-1 font-bold uppercase text-sm">POST</span>
              <span className="text-lg md:text-xl font-mono">/api/chat</span>
            </div>

            <div className="mb-6">
              <p className="text-lg font-bold uppercase mb-3">Headers</p>
              <pre className="p-4 bg-background border border-border text-accent overflow-x-auto text-sm">
{`Content-Type: application/json
Authorization: Bearer YOUR_TOKEN`}
              </pre>
            </div>

            <div>
              <p className="text-lg font-bold uppercase mb-3">Request Body Parameters</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 pr-4 font-bold uppercase text-accent">Parameter</th>
                      <th className="text-left py-3 pr-4 font-bold uppercase text-accent">Type</th>
                      <th className="text-left py-3 pr-4 font-bold uppercase text-accent">Default</th>
                      <th className="text-left py-3 font-bold uppercase text-accent">Description</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-b border-border">
                      <td className="py-3 pr-4 font-mono text-foreground">messages</td>
                      <td className="py-3 pr-4">array</td>
                      <td className="py-3 pr-4">—</td>
                      <td className="py-3">Array of {"{role, content}"} objects (required)</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 pr-4 font-mono text-foreground">model</td>
                      <td className="py-3 pr-4">string</td>
                      <td className="py-3 pr-4">llama-3.1-8b-instant</td>
                      <td className="py-3">Model to use</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 pr-4 font-mono text-foreground">temperature</td>
                      <td className="py-3 pr-4">number</td>
                      <td className="py-3 pr-4">1</td>
                      <td className="py-3">0-2 range</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 pr-4 font-mono text-foreground">max_completion_tokens</td>
                      <td className="py-3 pr-4">number</td>
                      <td className="py-3 pr-4">1024</td>
                      <td className="py-3">Max tokens in response</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 pr-4 font-mono text-foreground">top_p</td>
                      <td className="py-3 pr-4">number</td>
                      <td className="py-3 pr-4">1</td>
                      <td className="py-3">Nucleus sampling</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 pr-4 font-mono text-foreground">stream</td>
                      <td className="py-3 pr-4">boolean</td>
                      <td className="py-3 pr-4">true</td>
                      <td className="py-3">Enable streaming</td>
                    </tr>
                    <tr className="border-b border-border">
                      <td className="py-3 pr-4 font-mono text-foreground">reasoning_effort</td>
                      <td className="py-3 pr-4">string</td>
                      <td className="py-3 pr-4">—</td>
                      <td className="py-3">low, medium, high</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-mono text-foreground">stop</td>
                      <td className="py-3 pr-4">string</td>
                      <td className="py-3 pr-4">null</td>
                      <td className="py-3">Stop sequences</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Code Examples */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-8 text-accent">
            Code Examples
          </h2>
          
          <div className="border-2 border-border p-6 md:p-8">
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTab("curl")}
                className={`px-4 py-2 font-bold uppercase text-sm transition-colors ${
                  activeTab === "curl" 
                    ? "bg-accent text-accent-foreground" 
                    : "bg-background text-muted-foreground border border-border"
                }`}
              >
                curl
              </button>
              <button
                onClick={() => setActiveTab("javascript")}
                className={`px-4 py-2 font-bold uppercase text-sm transition-colors ${
                  activeTab === "javascript" 
                    ? "bg-accent text-accent-foreground" 
                    : "bg-background text-muted-foreground border border-border"
                }`}
              >
                JavaScript
              </button>
              <button
                onClick={() => setActiveTab("python")}
                className={`px-4 py-2 font-bold uppercase text-sm transition-colors ${
                  activeTab === "python" 
                    ? "bg-accent text-accent-foreground" 
                    : "bg-background text-muted-foreground border border-border"
                }`}
              >
                Python
              </button>
            </div>

            <pre className="p-4 bg-background border border-border text-accent overflow-x-auto text-sm">
{activeTab === "curl" && `curl -X POST https://kroz-gateway.vercel.app/api/chat \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -d '{"messages":[{"role":"user","content":"Hello!"}],"model":"llama-3.1-8b-instant","stream":false}'`}
{activeTab === "javascript" && `const res = await fetch("https://kroz-gateway.vercel.app/api/chat", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_TOKEN"
  },
  body: JSON.stringify({
    messages: [{ role: "user", content: "Hello!" }],
    model: "llama-3.1-8b-instant",
    stream: false
  })
});
const data = await res.json();
console.log(data.choices[0].message.content);`}
{activeTab === "python" && `import requests
res = requests.post("https://kroz-gateway.vercel.app/api/chat",
  headers={"Authorization": "Bearer YOUR_TOKEN"},
  json={"messages":[{"role":"user","content":"Hello!"}],
        "model":"llama-3.1-8b-instant","stream":False}
)
print(res.json()["choices"][0]["message"]["content"])`}
            </pre>
          </div>
        </section>

        {/* Error Codes */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-8 text-accent">
            Error Codes
          </h2>
          
          <div className="border-2 border-border overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-6 font-bold uppercase text-accent">Code</th>
                  <th className="text-left py-4 px-6 font-bold uppercase text-accent">Meaning</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border">
                  <td className="py-4 px-6 font-mono text-foreground">401</td>
                  <td className="py-4 px-6">Invalid token</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-6 font-mono text-foreground">429</td>
                  <td className="py-4 px-6">Daily limit exceeded / Rate limit hit</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-6 font-mono text-foreground">503</td>
                  <td className="py-4 px-6">All API keys exhausted</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-mono text-foreground">400 / 422 / 403</td>
                  <td className="py-4 px-6">Forwarded from Groq as-is</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Rate Limits */}
        <section>
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-8 text-accent">
            Rate Limits
          </h2>
          
          <div className="border-2 border-border overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-6 font-bold uppercase text-accent">Plan</th>
                  <th className="text-left py-4 px-6 font-bold uppercase text-accent">RPM</th>
                  <th className="text-left py-4 px-6 font-bold uppercase text-accent">Daily</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border">
                  <td className="py-4 px-6 font-bold text-foreground uppercase">Free</td>
                  <td className="py-4 px-6">10</td>
                  <td className="py-4 px-6">100</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-6 font-bold text-foreground uppercase">Pro</td>
                  <td className="py-4 px-6">1,000</td>
                  <td className="py-4 px-6">10,000</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-6 font-bold text-foreground uppercase">Starter (BYOK)</td>
                  <td className="py-4 px-6">200</td>
                  <td className="py-4 px-6">20,000</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-foreground uppercase">Business (BYOK)</td>
                  <td className="py-4 px-6">Unlimited</td>
                  <td className="py-4 px-6">Unlimited</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
