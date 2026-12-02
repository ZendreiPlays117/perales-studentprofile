"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";
import Landing from "./landing";

type School = { name: string; level: string; years: string };
type Project = {
  title: string;
  description: string;
  runNote: string;
  file: string;
};

const CONTACT_EMAIL = "zendreiperales@proton.me";

type Certificate = {
  title: string;
  issuer: string;
  completed: string;
  file: string;
};

const student = {
  name: "Zendrei Martin Jac A. Perales",
  course: "Bachelor of Science in Information Technology",
  birth: "2007-03-02",
};

type Languages = {
  language: string;
  description: string;
};

const education: School[] = [
  {
    level: "Elementary",
    name: "Jose L. Porras Elementary School",
    years: "2018–2019",
  },
  {
    level: "Junior High School",
    name: "Davao Central National High School",
    years: "2022–2023",
  },
  {
    level: "Senior High School",
    name: "Davao Chong Hua High School",
    years: "2024–2025",
  },
];

const projects: Project[] = [
  {
    title: "C++ Quiz",
    description: "Basic knowledge quiz for CC 102.",
    runNote: "Play it in VS Code or any terminal.",
    file: "/projects/Trivia Quiz.cpp",
  },
  {
    title: "Trolley Problem Java Edition",
    description: "Trolley problem project for CC 103.",
    runNote: "Play it in VS Code or any terminal.",
    file: "/projects/TrolleyProblemGame.zip",
  },
];

const languages: Languages[] = [
  {
    language: "HTML, CSS, and Javascript",
    description: "The Holy Trinity of Web Development",
  },
  {
    language: "Typescript + React JS",
    description: "Used in this Portfolio",
  },
  {
    language: "C++",
    description: "Used in Trivia Quiz C++",
  },
  {
    language: "Java",
    description: "Used in The Trolley Problem Java Edition",
  },
];

const certificates: Certificate[] = [
  {
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy",
    completed: "2026-05-21",
    file: "/files/certificates/JavaScript_Essentials_1_certificate_zendreimartinjac-perales-hcdc-edu-ph_0e49bc59-bc4b-4a6e-9520-ec63d3ddd210.pdf",
  },
];

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-14">
      <h2 id={id} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function SchoolItem({ name, level, years }: School) {
  return (
    <li className="group relative pb-8 pl-8 last:pb-0 sm:grid sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-6">
      {/* Line and dot share one 12px-wide rail, so both are centered on the same axis */}
      <span aria-hidden className="absolute inset-y-0 left-0 w-3">
        <span className="absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-line group-first:top-3.5 group-last:bottom-auto group-last:h-3.5" />
        <span className="absolute top-2 left-1/2 size-3 -translate-x-1/2 rounded-full bg-accent" />
      </span>
      <p className="leading-7 text-muted tabular-nums">{years}</p>
      <div>
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-muted">{level}</p>
      </div>
    </li>
  );
}

function ProjectItem({ title, description, runNote, file }: Project) {
  const fileName = file.split("/").pop() ?? file;
  const extension = fileName.split(".").pop();

  return (
    <li className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-6">
      <div className="max-w-prose">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-1">{description}</p>
        <p className="mt-1 text-sm text-muted">{runNote}</p>
      </div>
      <a
        href={file}
        download={fileName}
        className="inline-flex shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent px-4 py-2.5 font-medium text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
      >
        Download .{extension}
      </a>
    </li>
  );
}

function LanguageItem({ language, description }: Languages) {
  return (
    <li className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-6">
      <div className="max-w-prose">
        <h3 className="text-lg font-semibold">{language}</h3>
        <p className="mt-1">{description}</p>
      </div>
    </li>
  );
}

function CertificateItem({ title, issuer, completed, file }: Certificate) {
  return (
    <li className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-6">
      <div className="max-w-prose">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-1">{issuer}</p>
        <p className="mt-1 text-sm text-muted">
          Completed {formatDate(completed)}
        </p>
      </div>
      <a
        href={file}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent px-4 py-2.5 font-medium text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
      >
        View certificate
      </a>
    </li>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `Portfolio message from ${name.trim()}`;
    const body = `${message.trim()}\n\n${name.trim()}`;
    // Opens the visitor's email app with the message ready to send
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  const fieldClass =
    "mt-2 w-full rounded-lg border border-line bg-background px-4 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <div className="rounded-xl border border-line bg-surface p-5 sm:p-6">
      <p>
        Email me at{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium underline underline-offset-4"
        >
          {CONTACT_EMAIL}
        </a>{" "}
        or use the form to start a message.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
        <div>
          <label htmlFor="contact-name" className="font-medium">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="font-medium">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <p className="text-sm text-muted">
            This opens your email app with the message ready to send.
          </p>
          <button
            type="submit"
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent px-4 py-2.5 font-medium text-accent-foreground transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
          >
            Send message
          </button>
        </div>
      </form>
    </div>
  );
}

export default function Home() {
  return (
    <Landing>
      <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-20">
        <header className="border-b border-line pb-10">
          <h1 className="max-w-2xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
            {student.name}
          </h1>
          <p className="mt-6 text-lg">{student.course}</p>
          <p className="mt-1 text-muted">Born {formatDate(student.birth)}</p>
        </header>

        <Section id="education" title="Education">
          <ol>
            {education.map((school) => (
              <SchoolItem key={school.name} {...school} />
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
            {projects.map((project) => (
              <ProjectItem key={project.title} {...project} />
            ))}
          </ul>
        </Section>

        <Section id="languages" title="Languages I use">
          <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
            {languages.map((languages) => (
              <LanguageItem key={languages.language} {...languages} />
            ))}
          </ul>
        </Section>

        <Section id="certificates" title="Certificates (so far)">
          <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
            {certificates.map((certificate) => (
              <CertificateItem key={certificate.file} {...certificate} />
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <ContactForm />
        </Section>
      </main>
    </Landing>
  );
}
