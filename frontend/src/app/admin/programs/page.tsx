"use client";
import CrudPage from "@/components/admin/CrudPage";

export default function Page() {
  return (
    <CrudPage
      title="Programs"
      resource="programs"
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        {
          name: "summary",
          label: "Short summary (shown on cards)",
          type: "text",
        },
        { name: "description", label: "Full description", type: "textarea" },
        { name: "image", label: "Photo", type: "image" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: ["ongoing", "completed"],
        },
        {
          name: "order",
          label: "Display order (small number shows first)",
          type: "number",
        },
        { name: "published", label: "Visible on website", type: "checkbox" },
      ]}
      columns={[
        { key: "image", label: "Photo", image: true },
        { key: "title", label: "Title" },
        { key: "status", label: "Status" },
      ]}
    />
  );
}
