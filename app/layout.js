import './globals.css';
import Header from './components/Header';


export const metadata = {
title: 'Blog Listing - Next14',
description: 'Sample blog listing with Next.js 14 and Tailwind'
};


export default function RootLayout({ children }) {
return (
<html lang="en">
<body>
<Header />
<main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
</body>
</html>
);
}