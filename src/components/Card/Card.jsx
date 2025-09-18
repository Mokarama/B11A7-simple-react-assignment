import  { useEffect, useState } from 'react';
import auctionData from '../../../public/items.json'
const Card = () => {
     const [items, setItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setItems(auctionData);
  }, []);

  const handleAddFavorite = (item) => {
    const alreadyAdded = favorites.find(fav => fav.id === item.id);
    if (!alreadyAdded) {
      setFavorites([...favorites, item]);
      setTotal(total + item.currentBidPrice);
    }
  };
   const handleRemoveFavorite = (id, price) => {
    setFavorites(favorites.filter(fav => fav.id !== id));
    setTotal(total - price);
  };

    return (
        <div className="flex gap-8 container mx-auto px-10 py-10 border-3 border-blue-600 bg-[#DCE5F3]">
      {/* Active Auctions Table */}
      <div className="w-3/4  bg-white p-5 rounded-2xl border-2 border-yellow-700">
        <h2 className="text-xl font-bold">Active Auctions</h2>
        <table className="w-full border-2 border-red-500">
          <thead className='border-2 border-green-700'>
            <tr className='border-2 border-b-fuchsia-700 p-3'>
              <th>Items</th>
              <th>Current Bid</th>
              <th>Time Left</th>
              <th>Bid Now</th>
            </tr>
          </thead>
          <tbody className='border-2 border-red-600'>
          
             {items.map((item) => (
              <tr key={item.id}>
                <td className="flex items-center gap-2">
                  <img src={item.image} alt={item.title} className="w-10 h-10" />
                  {item.title}
                </td>
                <td>${item.currentBidPrice}</td>
                <td>{item.timeLeft}</td>
                <td>
                  <button 
                    disabled={favorites.find(fav => fav.id === item.id)}
                    onClick={() => handleAddFavorite(item)}
                    className={`p-2 rounded-full ${
                      favorites.find(fav => fav.id === item.id) 
                      ? "bg-red-400 cursor-not-allowed" 
                      : "bg-gray-200"
                    }`}
                  >
                    ❤️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Favorite Items Section */}
      <div className="w-1/4 bg-white p-4 rounded-lg border-2 border-red-500">
        <h2 className="text-lg font-bold">❤️ Favorite Items</h2>
        {favorites.length === 0 ? (
          <p>No favorites yet</p>
        ) : (
          <ul className=''>
            {favorites.map((fav) => (
              <li key={fav.id} className="flex justify-between items-center my-2">
                <span>{fav.title}</span>
                <span>${fav.currentBidPrice}</span>
                <button 
                  onClick={() => handleRemoveFavorite(fav.id, fav.currentBidPrice)}
                  className="text-red-600 font-bold"
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        )}
        <h3 className="mt-4 font-bold">Total bids Amount: ${total}</h3>
      </div>
    </div>
  );
}
  


export default Card;