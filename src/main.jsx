import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ChakraProvider, ColorModeScript } from '@chakra-ui/react'
import theme from './theme'
import { WorkspaceProvider } from "./context/WorkspaceContext";
import { CollectionsProvider } from "./context/CollectionsContext";
import { SearchProvider } from "./context/SearchContext";
import { AuthProvider } from './context/AuthContext'

ReactDOM.createRoot(document.getElementById('root')).render(

<ChakraProvider theme={theme}>
  <ColorModeScript initialColorMode={theme.config.initialColorMode} />

<AuthProvider>
  <WorkspaceProvider>
    
    <CollectionsProvider>
    <SearchProvider>
      <App />
    </SearchProvider>
    </CollectionsProvider>
    
  </WorkspaceProvider>
  </AuthProvider>
</ChakraProvider>


)
