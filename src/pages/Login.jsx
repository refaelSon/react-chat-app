import { Button, Input } from '@mui/material'
import React from 'react'


export default function Login() {
    return (
        <div>
            <Input type="email" placeholder='Email' />
            <Input type="password" placeholder='Password' />
            <Button > login </Button>

        </div>
    )
}
