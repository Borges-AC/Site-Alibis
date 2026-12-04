// Copyright (c) 2026 Artur Borges de Carvalho (Borges-AC)
// Licensed under the MIT License. See LICENSE file in the project root.

import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
