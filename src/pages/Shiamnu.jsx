import { marked } from "marked";
import DOMPurify from "dompurify";

const ProductDescription = ({ description }) => {
  if (!description) return <p>Loading description...</p>;

  const rawHtml = marked(description || "");
  const safeHtml = DOMPurify.sanitize(rawHtml);

  return (
    <div
      className="mt-5 whitespace-pre-line border-gray-200 rounded border max-w-150 overflow-x-hidden text-gray-500 md:w-4/5 max-h-64 overflow-y-auto border p-3"
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
};

export default ProductDescription;
