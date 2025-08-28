"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

export default function Dashboard() {
    const [selectedMessage, setSelectedMessage] = useState(null);

    const {
        mutate: getMessagesMutate,
        isPending: messageLoading,
        data,
    } = useMutation({
        mutationKey: ["getMessage"],
        mutationFn: (messageId) => axios.get(`/api/gmail/${messageId}`),
        onSuccess: (response) => {
            setSelectedMessage(response.data)
        }
    });

    const { data: messages, isLoading: messagesLoading } = useQuery({
        queryKey: ["getMessages"],
        queryFn: () => axios.get("/api/gmail"),
        select: (response) => response?.data?.data?.messages || [],
    });

    return (
        <div>
            <button
                onClick={() => {
                    getMessagesMutate();
                }}
            >
                Read
            </button>
            <div>
                {!messageLoading &&
                    !selectedMessage &&
                    messages?.length > 0 &&
                    messages?.map((m: any) => (
                        <p onClick={(e) => { e.preventDefault(); getMessagesMutate(m?.id) }}>{m?.id}</p>
                    ))}
                {selectedMessage && <div>abc</div>}
            </div>
        </div>
    );
}
