import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyCart from '../../errors/Emptycart';

function CheckoutModal({ open, onClose, cart, total, onOrderPlaced }: { open: boolean, onClose: () => void, cart: any[], total: number, onOrderPlaced: () => void }) {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({
    name: '', phone: '', address: '', city: '', pincode: '', state: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '', cardName: '', cardExpiry: '', cardCvv: '', upi: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (!open) {
      setStep(1);
      setAddress({ name: '', phone: '', address: '', city: '', pincode: '', state: '' });
      setPaymentMethod('card');
      setPaymentDetails({ cardNumber: '', cardName: '', cardExpiry: '', cardCvv: '', upi: '' });
      setError('');
      setOrderPlaced(false);
    }
  }, [open]);

  const handleNext = () => {
    setError('');
    if (step === 1) {
      if (!address.name || !address.phone || !address.address || !address.city || !address.pincode || !address.state) {
        setError('Please fill all address fields.');
        return;
      }
      if (!/^\d{6}$/.test(address.pincode)) {
        setError('Enter a valid 6-digit pincode.');
        return;
      }
      if (!/^\d{10}$/.test(address.phone)) {
        setError('Enter a valid 10-digit phone number.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (paymentMethod === 'card') {
        if (!/^\d{16}$/.test(paymentDetails.cardNumber.replace(/\s/g, '')) || !paymentDetails.cardName || !/^\d{2}\/\d{2}$/.test(paymentDetails.cardExpiry) || !/^\d{3}$/.test(paymentDetails.cardCvv)) {
          setError('Please enter valid card details.');
          return;
        }
      } else if (paymentMethod === 'upi') {
        if (!/^\w+@[\w.]+$/.test(paymentDetails.upi)) {
          setError('Enter a valid UPI ID.');
          return;
        }
      }
      setStep(3);
    }
  };

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOrderPlaced(true);
      // Save order to localStorage, user-specific
      const userData = localStorage.getItem('currentUser');
      if (!userData) {
        onOrderPlaced();
        return;
      }
      const user = JSON.parse(userData);
      const allOrders = JSON.parse(localStorage.getItem('orders') || '{}');
      const userOrders = allOrders[user.email] || [];
      const newOrder = {
        id: Date.now().toString(),
        items: cart,
        total,
        date: new Date().toLocaleString(),
        address: { ...address, email: user.email },
        paymentMethod,
      };
      allOrders[user.email] = [newOrder, ...userOrders];
      localStorage.setItem('orders', JSON.stringify(allOrders));
      onOrderPlaced();
    }, 1200);
  };

  if (!open) return null;

  // Render as a true popup over the cart page, with a subtle blur background
  return (
    <>
      <div className="fixed inset-0 z-40 backdrop-blur-sm transition-all" style={{background: 'rgba(255,255,255,0.2)'}} />
      <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 relative border border-gray-200 animate-fadeIn pointer-events-auto" style={{maxHeight: '90vh', overflowY: 'auto'}}>
          <button className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-2xl" onClick={onClose}>&times;</button>
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${step>=1?'bg-gray-900':'bg-gray-300'}`}>1</div>
            <div className={`h-1 w-8 ${step>=2?'bg-gray-900':'bg-gray-300'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${step>=2?'bg-gray-900':'bg-gray-300'}`}>2</div>
            <div className={`h-1 w-8 ${step>=3?'bg-gray-900':'bg-gray-300'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${step===3?'bg-gray-900':'bg-gray-300'}`}>3</div>
          </div>
          {orderPlaced ? (
            <div className="text-center py-8">
              <div className="text-green-600 text-3xl mb-2">✓</div>
              <div className="text-xl font-bold mb-2">Order Placed!</div>
              <div className="text-gray-600 mb-4">Thank you for shopping with us.<br/>Your order will be delivered soon.</div>
              <button className="px-6 py-2 bg-gray-900 text-white rounded-lg mt-2" onClick={onClose}>Close</button>
            </div>
          ) : (
          <>
            {step === 1 && (
              <div>
                <div className="text-lg font-semibold mb-2">Shipping Address</div>
                <div className="grid grid-cols-2 gap-3 mb-2">
                  <input className="border rounded px-3 py-2 col-span-2" placeholder="Full Name" value={address.name} onChange={e=>setAddress({...address, name: e.target.value})} />
                  <input className="border rounded px-3 py-2" placeholder="Phone" value={address.phone} onChange={e=>setAddress({...address, phone: e.target.value.replace(/[^\d]/g,'')})} maxLength={10} />
                  <input className="border rounded px-3 py-2" placeholder="Pincode" value={address.pincode} onChange={e=>setAddress({...address, pincode: e.target.value.replace(/[^\d]/g,'')})} maxLength={6} />
                  <input className="border rounded px-3 py-2 col-span-2" placeholder="Address" value={address.address} onChange={e=>setAddress({...address, address: e.target.value})} />
                  <input className="border rounded px-3 py-2" placeholder="City" value={address.city} onChange={e=>setAddress({...address, city: e.target.value})} />
                  <input className="border rounded px-3 py-2" placeholder="State" value={address.state} onChange={e=>setAddress({...address, state: e.target.value})} />
                </div>
                {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
                <button className="w-full py-2 bg-gray-900 text-white rounded-lg mt-2" onClick={handleNext}>Continue to Payment</button>
              </div>
            )}
            {step === 2 && (
              <div>
                <div className="text-lg font-semibold mb-2">Payment Method</div>
                <div className="flex gap-4 mb-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="paymethod" checked={paymentMethod==='card'} onChange={()=>setPaymentMethod('card')} /> Card
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="paymethod" checked={paymentMethod==='upi'} onChange={()=>setPaymentMethod('upi')} /> UPI
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="paymethod" checked={paymentMethod==='cod'} onChange={()=>setPaymentMethod('cod')} /> Cash on Delivery
                  </label>
                </div>
                {paymentMethod==='card' && (
                  <div className="grid gap-2 mb-2">
                    <input className="border rounded px-3 py-2" placeholder="Card Number" value={paymentDetails.cardNumber} onChange={e=>setPaymentDetails({...paymentDetails, cardNumber: e.target.value.replace(/[^\d]/g,'').slice(0,16)})} maxLength={16} />
                    <input className="border rounded px-3 py-2" placeholder="Name on Card" value={paymentDetails.cardName} onChange={e=>setPaymentDetails({...paymentDetails, cardName: e.target.value})} />
                    <div className="flex gap-2">
                      <input className="border rounded px-3 py-2 w-1/2" placeholder="MM/YY" value={paymentDetails.cardExpiry} onChange={e=>setPaymentDetails({...paymentDetails, cardExpiry: e.target.value.replace(/[^\d/]/g,'').slice(0,5)})} maxLength={5} />
                      <input className="border rounded px-3 py-2 w-1/2" placeholder="CVV" value={paymentDetails.cardCvv} onChange={e=>setPaymentDetails({...paymentDetails, cardCvv: e.target.value.replace(/[^\d]/g,'').slice(0,3)})} maxLength={3} />
                    </div>
                  </div>
                )}
                {paymentMethod==='upi' && (
                  <input className="border rounded px-3 py-2 mb-2" placeholder="UPI ID (e.g. name@bank)" value={paymentDetails.upi} onChange={e=>setPaymentDetails({...paymentDetails, upi: e.target.value})} />
                )}
                {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
                <div className="flex gap-2 mt-2">
                  <button className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg" onClick={()=>setStep(1)}>Back</button>
                  <button className="flex-1 py-2 bg-gray-900 text-white rounded-lg" onClick={handleNext}>Review Order</button>
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <div className="text-lg font-semibold mb-2">Review & Confirm</div>
                <div className="mb-2 text-sm text-gray-700">
                  <div><b>Ship to:</b> {address.name}, {address.address}, {address.city}, {address.state} - {address.pincode} <br/>Phone: {address.phone}</div>
                  <div className="mt-2"><b>Payment:</b> {paymentMethod==='card'?'Card':paymentMethod==='upi'?'UPI':'Cash on Delivery'}</div>
                </div>
                <div className="max-h-32 overflow-y-auto border rounded mb-2">
                  {cart.map(item => (
                    <div key={item.id+'-'+item.color} className="flex items-center gap-2 px-2 py-1 border-b last:border-b-0">
                      <img src={item.pictureUrl} alt={item.name} className="w-10 h-10 object-cover rounded" />
                      <div className="flex-1 text-xs">{item.name} <span className="text-gray-500">x{item.quantity}</span></div>
                      <div className="text-xs font-bold">₹{(item.price*item.quantity).toLocaleString()}</div>
                    </div>
                  ))}
                </div>
                <div className="text-right font-bold text-lg mb-2">Total: ₹{total.toLocaleString()}</div>
                <div className="flex gap-2 mt-2">
                  <button className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-lg" onClick={()=>setStep(2)}>Back</button>
                  <button className="flex-1 py-2 bg-green-600 text-white rounded-lg" onClick={handlePlaceOrder} disabled={loading}>{loading?'Placing...':'Place Order'}</button>
                </div>
              </div>
            )}
          </>) }
        </div>
      </div>
    </>
  );
}

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('cart');
    setCart(stored ? JSON.parse(stored) : []);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleRemove = (id: number, color: string) => {
    const newCart = cart.filter(item => !(item.id === id && item.color === color));
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const handleQuantityChange = (id: number, color: string, delta: number) => {
    const newCart = cart.map(item => {
      if (item.id === id && item.color === color) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const handleOrderPlaced = () => {
    setCart([]);
    localStorage.setItem('cart', JSON.stringify([]));
    window.dispatchEvent(new Event('cart-updated'));
    setShowOrderSuccess(true);
    setShowCheckout(false);
  };

  if (cart.length === 0) {
    return <EmptyCart/>;
  }

  return (
    <div className="max-w-3xl mx-auto py-16 px-4 relative">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Your Cart</h1>
      <div className="divide-y divide-gray-200">
        {cart.map((item) => (
          <div key={item.id + '-' + item.color} className="flex items-center gap-6 py-6">
            <img src={item.pictureUrl} alt={item.name} className="w-24 h-24 object-cover rounded border" />
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-900">{item.name}</h2>
              <div className="text-gray-500 text-sm mb-1">Brand: {item.productBrand} | Type: {item.productType}</div>
              <div className="text-gray-500 text-sm mb-1">Color: <span style={{backgroundColor: item.color}} className="inline-block w-4 h-4 rounded align-middle border ml-1"></span></div>
              <div className="text-gray-700 text-sm flex items-center gap-2">
                <button
                  className="w-7 h-7 rounded border border-gray-400 text-lg flex items-center justify-center hover:bg-gray-100"
                  onClick={() => handleQuantityChange(item.id, item.color, -1)}
                  aria-label="Decrease quantity"
                >-</button>
                <span className="px-2">{item.quantity}</span>
                <button
                  className="w-7 h-7 rounded border border-gray-400 text-lg flex items-center justify-center hover:bg-gray-100"
                  onClick={() => handleQuantityChange(item.id, item.color, 1)}
                  aria-label="Increase quantity"
                >+</button>
              </div>
            </div>
            <div className="text-lg font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</div>
            <button onClick={() => handleRemove(item.id, item.color)} className="ml-4 px-3 py-1 text-red-600 border border-red-200 rounded hover:bg-red-50">Remove</button>
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-between items-center">
        <div className="text-xl font-bold text-gray-900">Total: ₹{total.toLocaleString()}</div>
        <button className="px-8 py-3 bg-gray-900 text-white rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors" onClick={()=>setShowCheckout(true)}>Checkout</button>
      </div>
      <CheckoutModal open={showCheckout} onClose={()=>setShowCheckout(false)} cart={cart} total={total} onOrderPlaced={handleOrderPlaced} />
      {showOrderSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full border border-gray-200 flex flex-col items-center animate-fadeIn">
            <div className="text-green-600 text-4xl mb-2">✓</div>
            <div className="text-2xl font-bold mb-2">Order Placed!</div>
            <div className="text-gray-600 mb-4 text-center">Thank you for shopping with us.<br/>Your order will be delivered soon.</div>
            <button className="px-6 py-2 bg-gray-900 text-white rounded-lg mt-2" onClick={()=>setShowOrderSuccess(false)}>Close</button>
          </div>
        </div>
      )}
      <div className="mt-8">
        <Link to="/shop" className="text-gray-600 hover:underline">Continue Shopping</Link>
      </div>
    </div>
  );
}
