// components/EditableDoc.jsx
"use client";

import React, { useEffect, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export default function EditableDoc({ initialContent = "" }) {
  const [html, setHtml] = useState(initialContent);

  const editor = useEditor({
    extensions: [StarterKit],
    content: initialContent,
    onUpdate: ({ editor }) => setHtml(editor.getHTML()),
    immediatelyRender: false,
  });

  // cleanup (defensive)
  useEffect(() => {
    return () => editor?.destroy?.();
  }, [editor]);

  return (
    <div className="w-full max-w-3xl mx-auto mt-6">
      <h2 className="text-xl font-semibold mb-4">Editable Document</h2>

      <div className="border rounded-lg p-4 min-h-[300px]">
        <EditorContent editor={editor} />
      </div>

      <div className="mt-6">
        <h3 className="font-medium mb-2">Current Document (HTML)</h3>
        <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">{html}</pre>
      </div>
    </div>
  );
}
