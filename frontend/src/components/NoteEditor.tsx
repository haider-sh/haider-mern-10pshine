import { Editor } from "@tinymce/tinymce-react";

function NoteEditor({
  content,
  setContent,
}: {
  content: string;
  setContent: (content: string) => void;
}) {

  return (
    <div className="w-full items-center gap-3 flex">
      <Editor
        apiKey="7mzvcy8qrpnzp6b2etju0s5yccquzmm9st3qnybtgfagi0jv"
        value={content}
        onEditorChange={(newValue) => setContent(newValue)}
        init={{
          content_style:
            "body { font-family:Helvetica,Arial,sans-serif; font-size:14px; color: #E7E9EA; background-color: #000000; margin-top: 5px;} h1 { color: #ff0000; }",
          skin: "oxide-dark",
          height: 250, 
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
    </div>
  );
}

export default NoteEditor;
