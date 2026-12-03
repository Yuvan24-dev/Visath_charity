"use client";
import CrudPage from "@/components/admin/CrudPage";

export default function Page() {
  return (
    <CrudPage
      title="Gallery"
      resource="gallery"
      fields={[
        { name: "image", label: "Photo", type: "image", required: true },
        { name: "caption", label: "Caption", type: "text" },
        { name: "published", label: "Visible on website", type: "checkbox" },
      ]}
      columns={[
        { key: "image", label: "Photo", image: true },
        { key: "caption", label: "Caption" },
      ]}
    />
  );
}
