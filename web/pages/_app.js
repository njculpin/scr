import '../styles/globals.css'
import { AuthProvider } from '../context/auth'
// import { MintProvider } from "../context/mint";

function MyApp({ Component, pageProps }) {
  return (
    <>
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    </>
  )
}

export default MyApp
