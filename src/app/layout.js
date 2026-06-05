
import './globals.css'; // 👈 Tailwind classes ke liye bohot zaroori hai!

export const metadata = {
  title: 'AI Math Challenge Game',
  description: 'Infinite fullstack math gaming powered by Gemini AI',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#050816] antialiased">
        {children}
        
      </body>
    </html>
  );
}