import { Editor } from "@tinymce/tinymce-react";
import { useEffect, useRef, useState } from "react";
import { Save } from "lucide-react";
import type { Editor as TinyMCEEditor } from "tinymce";

function NoteEditor({
  initialValue,
  setContent,
}: {
  initialValue: string;
  setContent: (content: string) => void;
}) {
  const editorRef = useRef<TinyMCEEditor | null>(null);
  const [dirty, setDirty] = useState(false);
  useEffect(() => setDirty(false), [initialValue]);
  const save = () => {
    if (editorRef.current) {
      const content = editorRef.current.getContent();

      setDirty(false);
      editorRef.current.setDirty(false);

      setContent(content);
    }
  };

  return (
    <div className="w-full items-center gap-3 flex flex-col flex-1">
      <Editor
        apiKey="7mzvcy8qrpnzp6b2etju0s5yccquzmm9st3qnybtgfagi0jv"
        initialValue={initialValue}
        onInit={(evt, editor) => (editorRef.current = editor)}
        onDirty={() => setDirty(true)}
        init={{
          content_style:
            "body { font-family:Helvetica,Arial,sans-serif; font-size:14px; color: #E7E9EA; background-color: #000000; margin-top: 5px;} h1 { color: #ff0000; }",
          skin: "oxide-dark",
          height: 350, 
          width: "100%",
          toolbar:
            "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat",
          tinycomments_mode: "embedded",
          tinycomments_author: "Author name",
          mergetags_list: [
            { value: "First.Name", title: "First Name" },
            { value: "Email", title: "Email" },
          ],
        }}
      />
      <button className="cursor-pointer" onClick={save} disabled={!dirty}>
        <Save />
      </button>
      {dirty && <p>You have unsaved content!</p>}
    </div>
  );
}

export default NoteEditor;
