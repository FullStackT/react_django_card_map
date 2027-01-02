import Bill from "./Bill"

function Card({ card, bills, cards, onRequestMove, onEditBill, onEditCard, onDeleteCard, onEditColor }) {
    return (
        <div className="col-12 col-lg-6">
            <div className="panel">
                <div className="credit-card" style={{ "--card-color": card.color }}>
                    <button
                        type="button"
                        className="edit-color-btn"
                        title="Edit color"
                        aria-label="Edit card color"
                        onClick={() => onEditColor(card)}
                    >
                        <i className="bi bi-palette"></i>
                    </button>
                    <div className="credit-card-number">•••• •••• •••• {card.last_four}</div>
                    <div className="d-flex justify-content-between align-items-end">
                        <div className="credit-card-owner">{card.owner}</div>
                        <div className="d-flex gap-2">
                            <button type="button" className="btn btn-sm btn-outline-light" onClick={() => onEditCard(card)}>Edit</button>
                            <button type="button" className="btn btn-sm btn-outline-light" onClick={() => onDeleteCard(card)}>Delete</button>
                        </div>
                    </div>
                </div>

                <ul className="list-group list-group-flush">
                    {bills.length === 0 && (
                        <li className="list-group-item text-body-secondary">No bills on this card.</li>
                    )}
                    {bills.map((bill) => (
                        <Bill
                            key={bill.id}
                            bill={bill}
                            cards={cards}
                            onRequestMove={onRequestMove}
                            onEdit={onEditBill}
                        />
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Card
