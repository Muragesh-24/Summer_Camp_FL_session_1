import type { AppProps } from "next/app";

// This file only exists to complete the minimal Pages Router shim used by the build.
// The App Router still powers the actual demo experience in the app/ directory.
export default function MyApp({ Component, pageProps }: Readonly<AppProps>) {
  return <Component {...pageProps} />;
}