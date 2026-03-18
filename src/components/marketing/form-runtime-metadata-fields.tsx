"use client";

import { useEffect, useState } from "react";

export function FormRuntimeMetadataFields({ source }: { source: string }) {
  const [originPath, setOriginPath] = useState("");
  const [originQuery, setOriginQuery] = useState("");
  const [originUrl, setOriginUrl] = useState("");

  useEffect(() => {
    setOriginPath(window.location.pathname);
    setOriginQuery(window.location.search);
    setOriginUrl(window.location.href);
  }, []);

  return (
    <>
      <input name="source" type="hidden" value={source} />
      <input name="originPath" type="hidden" value={originPath} />
      <input name="originQuery" type="hidden" value={originQuery} />
      <input name="originUrl" type="hidden" value={originUrl} />
    </>
  );
}
