interface ManualAttendanceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ManualAttendanceModal({ isOpen, onClose }: ManualAttendanceModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <h2 className="text-xl font-semibold mb-4">Manual Attendance</h2>
        <p className="text-gray-600 mb-4">Manual attendance form will be implemented here</p>
        <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded">Close</button>
      </div>
    </div>
  );
}