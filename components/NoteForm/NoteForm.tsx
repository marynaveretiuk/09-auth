"use client";

import { useState } from "react";
import type { NoteTag } from "@/types/note";
import css from "./NoteForm.module.css";

interface NoteFormValues {
  title: string;
  content: string;
  tag: NoteTag;
}

interface NoteFormProps {
  initialValues?: NoteFormValues;
  onSubmit: (values: NoteFormValues) => void;
  isPending?: boolean;
  submitLabel?: string;
}

const noteTags: NoteTag[] = ["Todo", "Work", "Personal", "Meeting", "Shopping"];

export default function NoteForm({
  initialValues = {
    title: "",
    content: "",
    tag: "Todo",
  },
  onSubmit,
  isPending = false,
  submitLabel = "Save",
}: NoteFormProps) {
  const [title, setTitle] = useState(initialValues.title);
  const [content, setContent] = useState(initialValues.content);
  const [tag, setTag] = useState<NoteTag>(initialValues.tag);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onSubmit({
      title,
      content,
      tag,
    });
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          className={css.input}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          className={css.textarea}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={6}
          required
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          className={css.select}
          value={tag}
          onChange={(event) => setTag(event.target.value as NoteTag)}
        >
          {noteTags.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className={css.submitButton} disabled={isPending}>
        {submitLabel}
      </button>
    </form>
  );
}
