"use client";
import Loader from "@/app/components/loader";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "next/navigation";
import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Message() {
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["message", id],
    queryFn: () => axios.get(`/api/messages/${id}`),
    select: (res) => res.data,
    enabled: !!id,
  });
  return (
    <div>
      {isLoading ? (
        <Loader />
      ) : data?.summary ? (
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {data?.summary}
        </ReactMarkdown>
      ) : null}
    </div>
  );
}
