export default function Modal({ children }) {
  return (
    <div className="fixed inset-0 w-screen h-screen bg-black/50 flex justify-center items-center z-50">
      {children}
    </div>
  );
}
