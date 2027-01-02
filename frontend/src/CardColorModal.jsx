import { useState } from "react"
import Modal from "./Modal"
import { putJSON } from "./api"

const PRESETS = ["#1e3a5f", "#1a1a1a", "#4b2c83", "#0f5132", "#842029", "#b35c00", "#055160", "#6c757d"];

function CardColorModal({ card, onClose, onSaved }) {
    const [color, setColor] = useState(card.color);
    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const handleSave = async () => {
        setSubmitting(true);
        setError(null);
        try {
            const saved = await putJSON(`/cards/${card.id}`, { owner: card.owner, last_four: card.last_four, color });
            onSaved(saved);
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Modal title="Card Color" onClose={onClose}>
            <div className="modal-body text-start">
                {error && <div className="alert alert-danger" style={{ whiteSpace: "pre-line" }}>{error}</div>}

                <div className="credit-card rounded mb-3" style={{ "--card-color": color }}>
                    <div className="credit-card-number">•••• •••• •••• {card.last_four}</div>
                    <div className="credit-card-owner">{card.owner}</div>
                </div>

                <div className="d-flex flex-wrap gap-2 align-items-center">
                    {PRESETS.map((preset) => (
                        <button
                            key={preset}
                            type="button"
                            className={`color-swatch ${preset === color ? "selected" : ""}`}
                            style={{ background: preset }}
                            aria-label={`Use color ${preset}`}
                            onClick={() => setColor(preset)}
                        />
                    ))}
                    <label className="ms-2 d-flex align-items-center gap-2 mb-0">
                        Custom
                        <input
                            type="color"
                            className="form-control form-control-color"
                            value={color}
                            onChange={(e) => setColor(e.target.value)}
                        />
                    </label>
                </div>
            </div>
            <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                <button type="button" className="btn btn-primary" onClick={handleSave} disabled={submitting}>
                    {submitting ? "Saving..." : "Save"}
                </button>
            </div>
        </Modal>
    )
}

export default CardColorModal
