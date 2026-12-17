'use client';
import { FormEvent, useState } from "react";

type Scene = { seconds: number; concept: string; narration: string; on_screen_text: string; visual_direction: string };
type Lesson = { topic: string; hook: string; learning_goal: string; estimated_seconds: number; scenes: Scene[]; recall_question: { question: string; answer: string; explanation: string } };

export default function Home() {
  const [topic, setTopic] = useState("");
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [mode, setMode] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [answerShown, setAnswerShown] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setLesson(null);
    setNote("");
    setAnswerShown(false);
    try {
      const res = await fetch("/api/lesson", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setLesson(data.lesson);
      setMode(data.mode);
      setNote(data.note || "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="shell">
      <nav className="nav"><div className="logo">SCROLL<span>.</span></div><div className="pill">Learn at scroll speed</div></nav>
      <section className="hero">
        <div className="eyebrow">Less lecture. More “ohhh, I get it.”</div>
        <h1>Make any topic<br /><span className="grad">click.</span></h1>
        <p className="sub">Drop a topic. Get a punchy, visual lesson plan built for short-form learning. No 40-minute lectures required.</p>
        <form className="composer" onSubmit={submit}>
          <input value={topic} onChange={e => setTopic(e.target.value)} placeholder="Try: How does GPS spoofing work?" maxLength={180} />
          <button disabled={loading || topic.trim().length < 3}>{loading ? "Cooking..." : "Teach me ↗"}</button>
        </form>
        <div className="hint">Try “Blockchain consensus”, “Black holes” or “TCP vs UDP”</div>
        {error && <div className="result error">{error}</div>}
        {lesson && <article className="result">
          <div className="status">{mode === "sample" ? "SAMPLE LESSON · API KEY NOT CONFIGURED" : "AI LESSON GENERATED"} · {lesson.estimated_seconds}s</div>
          <h2>{lesson.topic}</h2>
          <p><strong>{lesson.hook}</strong></p>
          <p>{lesson.learning_goal}</p>
          {note && <p>{note}</p>}
          {lesson.scenes.map((s, i) => <div className="scene" key={i}>
            <div className="num">0{i + 1}</div>
            <div><strong>{s.concept} · {s.seconds}s</strong><small>{s.narration}<br /><span className="screen-text">ON SCREEN: {s.on_screen_text}</span><br />VISUAL: {s.visual_direction}</small></div>
          </div>)}
          <div className="quiz">
            <div className="num">?</div>
            <div><strong>Quick check</strong><p>{lesson.recall_question.question}</p>
              {answerShown ? <div className="answer"><strong>{lesson.recall_question.answer}</strong><p>{lesson.recall_question.explanation}</p></div> : <button type="button" className="reveal" onClick={() => setAnswerShown(true)}>Reveal answer</button>}
            </div>
          </div>
          <p className="hint">Storyboard stage only — MP4 rendering is the next milestone.</p>
        </article>}
      </section>
    </main>
  );
}
