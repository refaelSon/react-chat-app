import React from 'react'
import { useParams } from 'react-router';

export default function ChatView() {
    const { id } = useParams();
    if (!id) {
        return <div>please select a chat</div>
    }
    return (
        <div>ChatView - {id}</div>
    )
}
