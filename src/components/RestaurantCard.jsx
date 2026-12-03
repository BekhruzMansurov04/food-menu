const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="restaurant-card">
      <img
        src={restaurant.imageUrl}
        alt={restaurant.name}
        className="restaurant-card-image"
      />

      <div className="restaurant-card-body">
        <h3 className="restaurant-card-name">
          {restaurant.name}
        </h3>

        <p className="restaurant-card-cuisine">
          {restaurant.cuisine}
        </p>
      </div>
    </div>
  );
};

export default RestaurantCard;