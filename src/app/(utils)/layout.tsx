export default function UtilsLayout({
  Children,
}: Readonly<{
  Children: React.ReactNode;
}>) {
  return (
    <>
      <h1>Sweetsan</h1>
      <p>This is a page Children </p>
      {Children}
    </>
  );
}
