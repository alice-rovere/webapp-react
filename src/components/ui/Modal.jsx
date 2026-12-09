export default function Modal({ children }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 w-screen h-screen bg-black/50 flex justify-center items-center z-50"
    >
      {children}
    </div>
  );
}

// si potrebbe restituire con react portal; gestione da tastiera incompleta.
//role e aria modal rendono la modale accessibile agli screen reader
