import { useState } from "react"
import Modal from "./Modal"
import { postJSON, putJSON } from "./api"

// Adds a new card, or edits an existing one when `card` is passed in.
function CardFormModal({ card, onClose, onSaved }) {
    const isEdit = Boolean(card);
    const [owner, setOwner] = useState(card?.owner ?? "");
    const [lastFour, setLastFour] = useState(card?.last_four ?? "");
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        try {
            const saved = isEdit
                ? await putJSON(`/cards/${card.id}`, { owner, last_four: lastFour, color: card.color })
                : await postJSON("/cards/create/", { owner, last_four: lastFour });
            onSaved(saved);
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Modal title={isEdit ? "Edit Card" : "Add Card"} onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <div className="modal-body text-start">
                    {error && <div className="alert alert-danger" style={{ whiteSpace: "pre-line" }}>{error}</div>}

                    <div className="mb-3">
                        <label htmlFor="card-owner" className="form-label">Card holder</label>
                        <input
                            id="card-owner"
                            type="text"
                            className="form-control"
                            maxLength={50}
                            required
                            autoFocus
                            value={owner}
                            onChange={(e) => setOwner(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="card-last-four" className="form-label">Last 4 digits</label>
                        <input
                            id="card-last-four"
                            type="text"
                            inputMode="numeric"
                            className="form-control"
                            pattern="\d{4}"
                            title="Exactly 4 digits"
                            maxLength={4}
                            required
                            value={lastFour}
                            onChange={(e) => setLastFour(e.target.value.replace(/\D/g, ""))}
                        />
                    </div>
                </div>

                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                        {submitting ? "Saving..." : isEdit ? "Save" : "Add Card"}
                    </button>
                </div>
            </form>
        </Modal>
    )
}

export default CardFormModal
