import Card from './Components/Card'
import Card1 from './Components/Card1';
import FoodCard from './Components/FoodCard';
import ProductCard from './Components/productCard';

const App = () => {
  const user =
    [
      {
        "id": 1,
        "title": "Nike Airforce1 Premium",
        "tagline": "Own The Airforce",
        "description": "Step back into classic hoops style with durable leather.",
        "price": 111,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
      },
      {
        "id": 2,
        "title": "Nike Air Max 90",
        "tagline": "Feel The Air",
        "description": "Iconic running shoe with visible air cushioning.",
        "price": 129,
        "image": "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop"
      },
      {
        "id": 3,
        "title": "Adidas Ultraboost",
        "tagline": "Energy Return",
        "description": "Responsive boost cushioning for everyday comfort.",
        "price": 150,
        "image": "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop"
      },
      {
        "id": 4,
        "title": "Puma RS-X",
        "tagline": "Bold Style",
        "description": "Chunky design with retro running inspiration.",
        "price": 120,
        "image": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop"
      },
      {
        "id": 5,
        "title": "Nike Dunk Watch",
        "tagline": "Street Classic",
        "description": "Timeless basketball sneaker with modern comfort.",
        "price": 115,
        "image": "../src/assets/img4.jpg"
      },
      {
        "id": 6,
        "title": "Adidas NMD R1",
        "tagline": "Urban Runner",
        "description": "Modern sneaker built for city exploration.",
        "price": 140,
        "image": "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=400&h=400&fit=crop"
      },
      {
        "id": 7,
        "title": "New Balance 574",
        "tagline": "Everyday Icon",
        "description": "Classic design with superior cushioning.",
        "price": 110,
        "image": "https://images.unsplash.com/photo-1584735175097-719d848f8449?w=400&h=400&fit=crop"
      },
      {
        "id": 8,
        "title": "Nike Blazer Mid",
        "tagline": "Vintage Vibes",
        "description": "Old-school basketball style with modern durability.",
        "price": 125,
        "image": "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=400&h=400&fit=crop"
      },
      {
        "id": 9,
        "title": "Reebok Club C 85",
        "tagline": "Clean Classic",
        "description": "Minimalist tennis-inspired sneaker.",
        "price": 100,
        "image": "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=400&fit=crop"
      },
      {
        "id": 10,
        "title": "Converse Chuck 70",
        "tagline": "Timeless Street",
        "description": "Premium version of the classic Chuck Taylor.",
        "price": 95,
        "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop"
      }
    ]
    ;

  return (
    <>

      {/* <section className="flex flex-wrap gap-6 px-6 py-4 justify-center">
        

        {user.map(function (info, i) {
          console.log(i)
          return (
            <div key={i} >
              <Card1 data={info} />
            </div>
          )
        })}



      </section> */}
        <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <FoodCard />
    </div>
      {/* <Card1 /> */}
    </>
  );
};

export default App;
