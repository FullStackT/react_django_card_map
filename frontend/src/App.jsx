import { useEffect, useState } from 'react'
import './App.css'
import Card from './Card'
import Bill from './Bill'
import BillFormModal from './BillFormModal'
import CardFormModal from './CardFormModal'
import CardColorModal from './CardColorModal'
import ConfirmModal from './ConfirmModal'
import { API_URL, putJSON, deleteJSON } from './api'

const cardLabel = (card) => `${card.owner} (*${card.last_four})`;

function App() {
  const [cards, setCards] = useState([]);
  const [bills, setBills] = useState([]);

  const [loading, setLoading] = useState(true);
  const [showBillForm, setShowBillForm] = useState(false);
  const [editingBill, setEditingBill] = useState(null);
  const [showCardForm, setShowCardForm] = useState(false);
  const [editingCard, setEditingCard] = useState(null);     // null = adding
  const [colorCard, setColorCard] = useState(null);         // card whose color is being edited
  const [pendingDelete, setPendingDelete] = useState(null); // card waiting for delete confirmation
  const [pendingMove, setPendingMove] = useState(null);

  useEffect(() => {
    Promise.all([fetchCards(), fetchBills()]).finally(() => setLoading(false));
  }, []);

  // We need our cards and our bills
  const fetchCards = async () => {
    try {
      const response = await fetch(`${API_URL}/cards/`);
      const data = await response.json();
      setCards(data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchBills = async () => {
    try {
      const response = await fetch(`${API_URL}/bills/`);
      const data = await response.json();
      setBills(data);
    } catch (err) {
      console.log(err);
    }
  };

  // Derived from state on every render -- not stored separately.
  const sortedBills = [...bills].sort(
    (a, b) => a.company.localeCompare(b.company) || a.subscriber.localeCompare(b.subscriber)
  );
  const billsForCard = (cardId) => sortedBills.filter((b) => b.card === cardId);
  const unassignedBills = billsForCard(null);
  const cardById = (id) => cards.find((c) => c.id === id);

  // Add, edit bills and cards
  const openAddBill = () => {
    setEditingBill(null);
    setShowBillForm(true);
  };

  const openEditBill = (bill) => {
    setEditingBill(bill);
    setShowBillForm(true);
  };

  const handleBillSaved = (saved) => {
    setBills((prev) =>
      prev.some((b) => b.id === saved.id)
        ? prev.map((b) => (b.id === saved.id ? saved : b))
        : [...prev, saved]
    );
    setShowBillForm(false);
  };

  const openAddCard = () => {
    setEditingCard(null);
    setShowCardForm(true);
  };

  const openEditCard = (card) => {
    setEditingCard(card);
    setShowCardForm(true);
  };

  // Used by both the card form and the color picker.
  const handleCardSaved = (saved) => {
    setCards((prev) =>
      prev.some((c) => c.id === saved.id)
        ? prev.map((c) => (c.id === saved.id ? saved : c))
        : [...prev, saved]
    );
    setShowCardForm(false);
    setColorCard(null);
  };

  const deleteCard = async (card) => {
    await deleteJSON(`/cards/${card.id}`);
    setCards((prev) => prev.filter((c) => c.id !== card.id));
    // The backend unassigns the card's bills (SET_NULL); mirror that here.
    setBills((prev) => prev.map((b) => (b.card === card.id ? { ...b, card: null } : b)));
  };

  const deleteMessage = (card) => {
    const count = billsForCard(card.id).length;
    return (
      <>
        Delete <strong>{cardLabel(card)}</strong>?{" "}
        {count > 0
          ? `Its ${count} bill${count === 1 ? "" : "s"} will move to Unassigned Bills.`
          : "It has no bills."}
      </>
    );
  };

  // Assign, remove and change card are all "set this bill's card".
  const moveBill = async (bill, newCardId) => {
    const saved = await putJSON(`/bills/${bill.id}`, {
      company: bill.company,
      subscriber: bill.subscriber,
      card: newCardId,
    });
    setBills((prev) => prev.map((b) => (b.id === saved.id ? saved : b)));
  };

  // Assigning an unassigned bill happens right away; removing or changing asks first.
  const requestMove = (bill, toCardId) => {
    if (bill.card === null) {
      moveBill(bill, toCardId).catch((err) => alert(`Couldn't assign bill:\n${err.message}`));
    } else {
      setPendingMove({ bill, toCardId });
    }
  };

  const moveMessage = ({ bill, toCardId }) => {
    const name = `${bill.company} (${bill.subscriber})`;
    const from = <strong>{cardLabel(cardById(bill.card))}</strong>;
    if (toCardId === null) return <>Remove {name} from {from}? It will go to Unassigned Bills.</>;
    return <>Move {name} from {from} to <strong>{cardLabel(cardById(toCardId))}</strong>?</>;
  };

  return (
    <>
      <h1>Bill Tracker Website</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="container">
          <div className="d-flex gap-2 mb-3">
            <button className="btn btn-primary" onClick={openAddBill}>Add bill</button>
            <button className="btn btn-primary" onClick={openAddCard}>Add card</button>
          </div>

          {bills.length === 0 && <div className="alert alert-info">You don't have any bills yet.</div>}
          {cards.length === 0 && <div className="alert alert-info">You have no cards on file.</div>}

          {cards.length > 0 && (
            <div className="row g-3 mb-3">
              {cards.map((card) => (
                <Card
                  key={card.id}
                  card={card}
                  bills={billsForCard(card.id)}
                  cards={cards}
                  onRequestMove={requestMove}
                  onEditBill={openEditBill}
                  onEditCard={openEditCard}
                  onDeleteCard={setPendingDelete}
                  onEditColor={setColorCard}
                />
              ))}
            </div>
          )}

          {unassignedBills.length > 0 && (
            <div className="panel">
              <h3 className="panel-title">Unassigned Bills</h3>
              <ul className="list-group">
                {unassignedBills.map((bill) => (
                  <Bill
                    key={bill.id}
                    bill={bill}
                    cards={cards}
                    onRequestMove={requestMove}
                    onEdit={openEditBill}
                  />
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {showBillForm && (
        <BillFormModal
          bill={editingBill}
          cards={cards}
          onClose={() => setShowBillForm(false)}
          onSaved={handleBillSaved}
        />
      )}
      {showCardForm && (
        <CardFormModal
          card={editingCard}
          onClose={() => setShowCardForm(false)}
          onSaved={handleCardSaved}
        />
      )}
      {colorCard && (
        <CardColorModal
          card={colorCard}
          onClose={() => setColorCard(null)}
          onSaved={handleCardSaved}
        />
      )}
      {pendingDelete && (
        <ConfirmModal
          title="Delete card"
          message={deleteMessage(pendingDelete)}
          confirmLabel="Delete"
          onConfirm={async () => {
            await deleteCard(pendingDelete);
            setPendingDelete(null);
          }}
          onClose={() => setPendingDelete(null)}
        />
      )}
      {pendingMove && (
        <ConfirmModal
          title={pendingMove.toCardId === null ? "Remove from card" : "Change card"}
          message={moveMessage(pendingMove)}
          confirmLabel={pendingMove.toCardId === null ? "Remove" : "Move"}
          onConfirm={async () => {
            await moveBill(pendingMove.bill, pendingMove.toCardId);
            setPendingMove(null);
          }}
          onClose={() => setPendingMove(null)}
        />
      )}
    </>
  )
}

export default App
