import Link from "next/link";
import { AlertCircle, BookOpen, CheckCircle2, HelpCircle, Info } from "lucide-react";
import type { ToolDefinition } from "@/types/tool";
import { getCategoryBySlug } from "@/config/categories";
import { getRelatedTools } from "@/data/tools";
import { getRelatedGuides } from "@/data/guides";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildToolWebAppJsonLd } from "@/lib/seo/jsonld";
import { ToolWorkspace } from "./ToolWorkspace";
import { ScriptToVideoStudio } from "./ScriptToVideoStudio";
import { DurationCalculatorWorkspace } from "./DurationCalculatorWorkspace";
import { ImageToPromptWorkspace } from "./ImageToPromptWorkspace";
import { ToolCard } from "./ToolCard";
import { AdSlot } from "@/components/ads/AdSlot";

export function ToolPageTemplate({ tool }: { tool: ToolDefinition }) {
  const isHindi = tool.locale === "hi";
  const category = getCategoryBySlug(tool.category);
  const relatedTools = getRelatedTools(tool);
  const relatedGuides = getRelatedGuides(tool.relatedGuides);

  const breadcrumbs: BreadcrumbItem[] = isHindi
    ? [
        { name: "Home", path: "/" },
        { name: "हिंदी टूल्स", path: "/hi" },
        { name: tool.shortName, path: tool.canonicalUrl },
      ]
    : [
        { name: "Home", path: "/" },
        {
          name: category?.shortName ?? "Tools",
          path: category?.canonicalUrl ?? "/tools",
        },
        { name: tool.shortName, path: tool.canonicalUrl },
      ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd data={buildToolWebAppJsonLd(tool)} />
      <Breadcrumbs items={breadcrumbs} />

      {/* Page Header */}
      <header className="mb-6 max-w-4xl">
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <Link
              href={category.canonicalUrl}
              className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
            >
              {category.name}
            </Link>
          )}
          {tool.alternateLocaleUrl && (
            <Link
              href={tool.alternateLocaleUrl}
              className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300"
            >
              {isHindi ? "Open English Version" : "हिंदी संस्करण देखें"}
            </Link>
          )}
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {tool.h1}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {tool.description}
        </p>

        {tool.disclaimer && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
            <span>{tool.disclaimer}</span>
          </div>
        )}
      </header>

      {/* Interactive Workspace */}
      {tool.workspaceType === "script-to-video" ? (
        <ScriptToVideoStudio tool={tool} />
      ) : tool.workspaceType === "duration-calculator" ? (
        <DurationCalculatorWorkspace />
      ) : tool.workspaceType === "image-to-prompt" ? (
        <ImageToPromptWorkspace tool={tool} />
      ) : (
        <ToolWorkspace tool={tool} />
      )}

      {/* Optional Env-Gated Ad Slot */}
      <AdSlot slotId={`tool-mid-${tool.slug}`} format="horizontal" />

      {/* Supporting Editorial Sections (Server-Rendered for Rich HTML & Helpful Context) */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          {/* Examples */}
          {tool.examples.length > 0 && (
            <section aria-labelledby="examples-heading">
              <h2
                id="examples-heading"
                className="text-xl font-bold text-slate-900 dark:text-white"
              >
                {isHindi ? "व्यावहारिक उदाहरण" : "Practical Examples"}
              </h2>
              <div className="mt-4 space-y-4">
                {tool.examples.map((ex) => (
                  <div
                    key={ex.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {ex.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {ex.summary}
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
                      {ex.sampleOutput}
                    </pre>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* How to Use */}
          {tool.howToUse.length > 0 && (
            <section aria-labelledby="howto-heading">
              <h2
                id="howto-heading"
                className="text-xl font-bold text-slate-900 dark:text-white"
              >
                {isHindi ? "इस टूल का उपयोग कैसे करें" : `How to Use ${tool.shortName}`}
              </h2>
              <ol className="mt-4 space-y-2.5">
                {tool.howToUse.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Settings Guide */}
          {tool.settingsGuide.length > 0 && (
            <section aria-labelledby="settings-heading">
              <h2
                id="settings-heading"
                className="text-xl font-bold text-slate-900 dark:text-white"
              >
                {isHindi ? "सेटिंग्स और विकल्पों की समझ" : "Settings & Parameter Guide"}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {tool.settingsGuide.map((s) => (
                  <div
                    key={s.name}
                    className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {s.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Use Cases & Limitations */}
          <div className="grid gap-6 sm:grid-cols-2">
            {tool.useCases.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  {isHindi ? "प्रमुख उपयोग" : "Practical Use Cases"}
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {tool.useCases.map((uc, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {uc}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {tool.limitations.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
                <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                  {isHindi ? "सीमाएं और सावधानियां" : "Known Limitations"}
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {tool.limitations.map((lim, idx) => (
                    <li key={idx} className="leading-relaxed">
                      • {lim}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* FAQs */}
          {tool.faqs.length > 0 && (
            <section aria-labelledby="faq-heading">
              <h2
                id="faq-heading"
                className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white"
              >
                <HelpCircle className="h-5 w-5 text-indigo-500" />
                {isHindi ? "अक्सर पूछे जाने वाले प्रश्न (FAQ)" : "Frequently Asked Questions"}
              </h2>
              <div className="mt-4 space-y-3">
                {tool.faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <summary className="cursor-pointer text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {faq.question}
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Sidebar: Related Guides & Quick Links */}
        <aside className="space-y-6 lg:col-span-4">
          {relatedGuides.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                <BookOpen className="h-4 w-4 text-indigo-500" />
                {isHindi ? "संबंधित गाइड्स" : "Recommended Guides"}
              </h2>
              <ul className="mt-3 space-y-3">
                {relatedGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="group block rounded-xl border border-slate-100 p-3 hover:border-indigo-200 hover:bg-indigo-50/40 dark:border-slate-800 dark:hover:border-indigo-800 dark:hover:bg-slate-800/40"
                    >
                      <div className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400">
                        {guide.title}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                        {guide.excerpt}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200">
              {isHindi ? "प्राइवेसी और सुरक्षा" : "Privacy & Safety"}
            </h3>
            <p className="mt-2">
              {isHindi
                ? "आपके प्रॉम्प्ट सर्वर डेटाबेस में सेव नहीं होते। वैकल्पिक सेव्ड टूल्स और हालिया इतिहास केवल आपके ब्राउज़र में रहते हैं।"
                : "Your prompts are not stored in a user database. Saved favorites and recent runs remain strictly inside your browser's local storage."}
            </p>
          </div>
        </aside>
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-800">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {isHindi ? "अन्य उपयोगी क्रिएटर टूल्स" : "Related Creator Tools"}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.id} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
