function Bill({ bill, cards, onRequestMove, onEdit }) {
    const isAssigned = bill.card !== null;
    const otherCards = cards.filter((card) => card.id !== bill.card);

    const handleSelect = (e) => {
        if (e.target.value) onRequestMove(bill, Number(e.target.value));
    };

    return (
        <li className="list-group-item d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>
                <strong>{bill.company}</strong>
                <span className="text-body-secondary"> · {bill.subscriber}</span>
            </span>
            <div className="d-flex flex-wrap gap-2 ms-auto">
                <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => onEdit(bill)}>
                    Edit
                </button>
                {otherCards.length > 0 && (
                    <select className="form-select form-select-sm w-auto" value="" onChange={handleSelect}>
                        <option value="">{isAssigned ? "Change card..." : "Assign to card..."}</option>
                        {otherCards.map((card) => (
                            <option key={card.id} value={card.id}>
                                {card.owner} (*{card.last_four})
                            </option>
                        ))}
                    </select>
                )}
                {isAssigned && (
                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onRequestMove(bill, null)}>
                        Remove
                    </button>
                )}
            </div>
        </li>
    )
}

export default Bill
