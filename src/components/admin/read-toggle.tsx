"use client";
import { useOptimistic, useState, useTransition } from "react";
import { setInquiryRead } from "@/app/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ReadToggle({ id, isRead }: { id: number; isRead: boolean }) {
  const [optimisticRead, setOptimisticRead] = useOptimistic(isRead);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function toggle() {
    const next = !optimisticRead;
    setError(null);
    startTransition(async () => {
      setOptimisticRead(next);
      const result = await setInquiryRead(id, next);
      if (!result.ok) setError(result.error);
    });
  }

  return (
    <div className="flex flex-col items-start gap-2">
      {optimisticRead ? <Badge>Read</Badge> : <Badge variant="primary">New</Badge>}
      <Button variant="ghost" size="sm" disabled={isPending} onClick={toggle}>
        {optimisticRead ? "Mark as unread" : "Mark as read"}
      </Button>
      {error ? <p role="alert" className="text-xs font-medium text-danger">{error}</p> : null}
    </div>
  );
}