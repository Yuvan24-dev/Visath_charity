"use client";
import CrudPage from "@/components/admin/CrudPage";

export default function Page() {
  return (
    <CrudPage
      title="News & events"
      resource="news"
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        {
          name: "kind",
          label: "Type",
          type: "select",
          options: ["news", "event"],
        },
        { name: "eventDate", label: "Event date (for events)", type: "date" },
        { name: "body", label: "Content", type: "textarea" },
        { name: "image", label: "Photo", type: "image" },
        { name: "published", label: "Visible on website", type: "checkbox" },
      ]}
      columns={[
        { key: "image", label: "Photo", image: true },
        { key: "title", label: "Title" },
        { key: "kind", label: "Type" },
      ]}
    />
  );
}
