export const metadata = {
  title: 'Next.js + Cypress App',
  description: 'Testing Next.js with Cypress',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}