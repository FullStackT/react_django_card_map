import { useState } from "react"
import Modal from "./Modal"

function ConfirmModal({ title, message, confirmLabel = "Confirm", onConfirm, onClose }) {
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const handleConfirm = async () => {
        setSubmitting(true);
        setError(null);
        try {
            await onConfirm();
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Modal title={title} onClose={onClose}>
            <div className="modal-body text-start">
                {error && <div className="alert alert-danger" style={{ whiteSpace: "pre-line" }}>{error}</div>}
                <p className="mb-0">{message}</p>
            </div>
            <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleConfirm} disabled={submitting} autoFocus>
                    {submitting ? "Saving..." : confirmLabel}
                </button>
            </div>
        </Modal>
    )
}

export default ConfirmModal
