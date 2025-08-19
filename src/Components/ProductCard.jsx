import './ProductCard.css';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const imageUrl = product.attributes.image.data.attributes.url;

  return (
    <div className="card">
      <img src={`http://localhost:1337${imageUrl}`} alt={product.attributes.title} />
      <h3>{product.attributes.title}</h3>
      <p>${product.attributes.price}</p>
      <Link to={`/product/${product.id}`}>View Details</Link>
    </div>
  );
}
