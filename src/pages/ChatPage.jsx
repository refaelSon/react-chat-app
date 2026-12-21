import React from 'react'
import ChatView from '../components/ChatView'
import Chatlist from '../components/Chatlist'
import { Box, Stack } from '@mui/material'

export default function ChatPage() {
    return (
        <div>
            <Stack direction="row" spacing={2}>
                {/* <h1>ChatPage</h1> */}
                <Box sx={{ flex: 1 }}>
                    <Chatlist />
                </Box>
                <Box sx={{ flex: 3 }}>
                    <ChatView />

                </Box>
            </Stack>
        </div >
    )
}
