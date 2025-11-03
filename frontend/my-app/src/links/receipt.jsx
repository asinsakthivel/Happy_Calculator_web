import { useState } from "react";
import "./receipt.css"

const ReceiptPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [product, setProduct] = useState("");
  const [amount, setAmount] = useState("");

  const totalSpent = transactions.reduce((acc, val) => acc + val.amount, 0);

  const handleAddTransaction = () => {
    if (product && parseFloat(amount)) {
      const newTransaction = {
        product,
        amount: parseFloat(amount),
      };
      setTransactions([...transactions, newTransaction]);
      setProduct("");
      setAmount("");
    }
  };

  const handleEdit = (index) => {
    const newProduct = prompt("Enter new product name:", transactions[index].product);
    const newAmount = parseFloat(prompt("Enter new amount:", transactions[index].amount)) || 0;

    const updatedTransactions = [...transactions];
    updatedTransactions[index] = { product: newProduct, amount: newAmount };
    setTransactions(updatedTransactions);
  };

  const handleDelete = (index) => {
    const updatedTransactions = transactions.filter((_, i) => i !== index);
    setTransactions(updatedTransactions);
  };

  const handleDeleteAll = () => {
    setTransactions([]);
  };

  return (
    <>
    <div className="receipt-container">
      <div className="container my-5  p-4 rounded shadow">
        <h2 className="text-pink">ENTER A LIST</h2>
        <div className="row g-3 mb-4">
          <div className="col-12 col-md-5">
            <input
              type="text"
              className="form-control pink-border"
              placeholder="Enter product"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            />
          </div>
          <div className="col-12 col-md-5">
            <input
              type="number"
              className="form-control pink-border"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div className="col-12 col-md-2">
            <button className="btn btn-outline-danger" onClick={handleAddTransaction}>
              Add
            </button>
          </div>
        </div>

        <div className="d-flex justify-content-between mb-3">
          <h5 className="text-pink">Total Spent: ₹{totalSpent}</h5>
        </div>

        <div className="table-responsive ">
  <table className="table table-bordered table-hover table-secondary">
    <thead className="text-white pink-header">
      <tr>
        <th>Product</th>
        <th>Amount (₹)</th>
        <th>Edit</th>
        <th>Delete</th>
      </tr>
    </thead>
    <tbody>
      {transactions.map((item, index) => (
        <tr key={index}>
          <td>{item.product}</td>
          <td>{item.amount}</td>
          <td>
            <i
              className="bi bi-pen text-warning cursor-pointer"
              onClick={() => handleEdit(index)}
            ></i>
          </td>
          <td>
            <i
              className="bi bi-trash text-danger cursor-pointer"
              onClick={() => handleDelete(index)}
            ></i>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

        {transactions.length > 0 && (
          <div className="text-center mt-3">
            <button className="btn btn-outline-danger" onClick={handleDeleteAll}>
              Delete All
            </button>
          </div>
        )}
      </div>
    </div>
    </>
  );
};

export default ReceiptPage;
