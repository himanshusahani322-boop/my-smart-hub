import React from 'react'
import Head from 'next/head'

export default function Layout({ children, title = 'Social App' }: any) {
  return (
    <div>
      <Head>
        <title>{title}</title>
      </Head>
      <div className="min-h-screen bg-gray-50">{children}</div>
    </div>
  )
}
