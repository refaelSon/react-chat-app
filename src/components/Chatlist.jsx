import { Avatar, List, ListItem, ListItemAvatar, ListItemButton, ListItemText } from '@mui/material';
import React from 'react'
import { Link, Navigate } from 'react-router';

export default function Chatlist() {
    return (
        <List sx={{ width: '100%', maxWidth: 360, bgcolor: '#f0f0f0' }}>
            {chats.map(chat => <ChatlistItem key={chat.id} chat={chat}></ChatlistItem>)}

        </List>
    )
}

function ChatlistItem({ chat }) {
    return (
        <ListItem>
            <ListItemButton component={Link} to={'/chat/' + chat.id}>
                <ListItemAvatar >
                    <Avatar src={chat.avatar} alt={chat.name}> {chat.name[0]}</Avatar>

                </ListItemAvatar>
                <ListItemText primary={chat.name} secondary={chat.lastMessage} />


            </ListItemButton>
        </ListItem>
    )
}

const chats = [
    { id: 1, name: 'Elior', lastMessage: 'last message 1' },
    { id: 2, name: 'Refael', lastMessage: 'last message 2' },
    { id: 3, name: 'Amity', lastMessage: 'last message 3' },
    { id: 4, name: 'Raziel', lastMessage: 'last message 4' },
    { id: 5, name: 'Aviad', lastMessage: 'last message 5' }
];



