"use client";
export default function ErrorPage({reset}:{reset:()=>void}){return <section className="not-found"><div className="container"><strong>!</strong><h1>Something did not load as expected.</h1><p>Please try again. If the problem continues, use the official contact details once published.</p><button className="button button-primary" onClick={reset}>Try again</button></div></section>}
