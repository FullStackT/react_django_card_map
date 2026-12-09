import Bill from "./Bill"

function Card({ card, bills, cards, onRequestMove, onEdit }) {
    return (
        <div className="col-12 col-lg-6">
            <div className="panel">
                <div className="credit-card">
                    <div className="credit-card-number">•••• •••• •••• {card.last_four}</div>
                    <div className="credit-card-owner">{card.owner}</div>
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
                            onEdit={onEdit}
                        />
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Card
