export default function UtilsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <h1>Sweetsan</h1>
      <p>This is a page Children </p>
      {children}
    </>
  );
}
