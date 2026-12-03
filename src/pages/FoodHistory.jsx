import React, { useState } from 'react';

const FoodHistory = () => {
  const [activeTab, setActiveTab] = useState('food-history');
  const [selectedCard, setSelectedCard] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showPage, setShowPage] = useState(null); 
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const foods = [
    {
      id: 1, name: 'Plov',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-Qe3P7DPQJRW8sZOhk11GVsbOkZ58NPUfq5Al98IUzK0AZsjBGmeDiBU&s=10',
      title: 'Who Invented It, and Where?',
      description: 'Plov, also known as Osh, is the crown jewel of Uzbek cuisine. Its origins trace back to ancient Persia, but it was in the fertile valleys of Uzbekistan — particularly in Bukhara and Samarkand — that plov evolved into the iconic dish we know today. Cooked in a massive kazan over open flame, every region has its own secret recipe passed down through generations.',
    },
    {
      id: 2, name: 'Samsa',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoorRTz5rqj5r5Vo_xpRLGFF4yanWI6-VYj8IZOYhpxefNdSE0xTRlNP8&s=10',
      title: "The Silk Road's Culinary Gift",
      description: 'Samsa arrived in Central Asia along the ancient Silk Road, carried by merchants and travelers. These golden, flaky pastries filled with spiced meat and onions are baked in traditional clay ovens called tandoor. The crispy layers and aromatic filling make samsa an irresistible street food found in every bazaar across Uzbekistan.',
    },
    {
      id: 3, name: 'Lagman',
      image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&h=400&fit=crop',
      title: 'A Noodle Story Across Borders',
      description: 'Lagman reflects the deep cultural ties between Uzbekistan and its neighboring regions. This hand-pulled noodle soup, rich with vegetables, meat, and aromatic spices, showcases the Uyghur and Dungan influences on Uzbek cuisine. Each bowl tells a story of migration, trade, and the blending of culinary traditions across Central Asia.',
    },
    {
      id: 4, name: 'Manti',
      image: 'https://grabandgorecipes.com/wp-content/uploads/2012/12/manti-.jpg',
      title: 'Steam-Built Tradition',
      description: 'Manti are large steamed dumplings filled with minced meat, usually lamb or beef, mixed with chopped onions and pumpkin. Brought to Uzbekistan by nomadic Turkic tribes, manti is traditionally cooked in a multi-tiered steamer called a manti-kazan. Each family guards its own shaping technique and seasoning secrets.',
    },
    {
      id: 5, name: 'Shurpa',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo398KCpiWIGOCQL3PgS21oXYkpL2rcI-YIG-l3DqmI8kKQPCJtn8WTNg&s=10',
      title: 'The Ancient Healing Soup',
      description: 'Shurpa is one of the oldest dishes in Uzbek cuisine, dating back thousands of years. This nourishing soup made with meat, vegetables, and aromatic herbs was originally prepared by nomadic tribes over open fires. Rich in flavor and nutrients, shurpa has long been considered a restorative meal.',
    },
    {
      id: 6, name: 'Non',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCyAf7ao__qtWKuJty5edF2nENxKio-vcSDSVLKOOYPskb9TYlYpQyol4O&s=10',
      title: 'Sacred Bread of the Steppe',
      description: 'Uzbek non is not just bread — it is a symbol of life, hospitality, and tradition. Baked in clay tandoor ovens, each region produces distinct patterns and flavors. The decorative stamps pressed into the dough carry symbolic meanings.',
    },
    {
      id: 7, name: 'Shashlik',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop',
      title: 'Fire and Smoke Perfection',
      description: 'Shashlik is the art of grilling marinated meat over smoky charcoal, a tradition deeply rooted in Central Asian nomadic culture. The meat is cubed, seasoned with onions, salt, and spices, then skewered and cooked over burning grapevines.',
    },
    {
      id: 8, name: 'Norin',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXy9vxv7RyirWAEmvvJLtMS7zTSv0i1_tfVQ9GeryhPcnmU8KEUKgeryY&s=10',
      title: 'The Horse Meat Delicacy',
      description: 'Norin is a distinctive Uzbek dish made from hand-cut thin noodles served with finely chopped boiled horse meat and onions, dressed with a rich meat broth called shorva. Particularly popular in the Fergana Valley and Tashkent.',
    },
    {
      id: 9, name: 'Beshbarmak',
      image: 'https://www.remitly.com/blog/wp-content/uploads/2023/09/kazakhstan-beshbarmak-768x512.jpg',
      title: 'Five Fingers of Tradition',
      description: 'Beshbarmak, meaning "five fingers" in Turkic languages, is a ceremonial dish of boiled meat served over broad handmade noodles. Traditionally eaten with the hands, it symbolizes unity and community.',
    },
  ];

 

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>

     
      {toast && (
        <div style={{
          position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)',
          backgroundColor: '#1b4332', color: '#fff', padding: '14px 28px',
          borderRadius: '12px', fontSize: '14px', fontWeight: '600', zIndex: 2000,
          boxShadow: '0 8px 24px rgba(0,0,0,0.2)', animation: 'fadeIn 0.3s ease',
        }}>{toast}</div>
      )}

  
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 40px', height: '70px', backgroundColor: '#fff',
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)', position: 'sticky', top: 0, zIndex: 100,
        marginBottom: '20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer',  }} onClick={() => { setActiveTab('food-history'); setShowPage(null); }}>
        
          
          
         
        </div>
      </nav>

      {showPage && (
        <section style={{
          maxWidth: '700px', margin: '0 auto', padding: '0 30px', textAlign: 'center',marginBottom: '60px',
        }}>
          <h1 style={{ fontSize: '36px', fontWeight: '800', color: '#1b4332', margin: '0 0 20px' }}>{pages[showPage].title}</h1>
          <p style={{ fontSize: '17px', color: '#555', lineHeight: '1.8', margin: '0 0 30px' }}>{pages[showPage].text}</p>
          <button
            onClick={() => setShowPage(null)}
            style={{
              padding: '12px 32px', borderRadius: '50px', border: 'none', cursor: 'pointer',
              fontSize: '15px', fontWeight: '600', backgroundColor: '#2d6a4f', color: '#fff',
            }}
          >Back to Food History</button>
        </section>
      )}

      {!showPage && (
        <section style={{
          background: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 40%, #40916c 100%)',
          padding: '80px 40px 70px', textAlign: 'center', position: 'relative', overflow: 'hidden' ,marginBottom: '100px',
        }}>
          <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '200px', height: '200px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.1)' }} />
          <div style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '150px', height: '150px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.08)' }} />
          <h1 style={{ fontSize: '52px', fontWeight: '800', color: '#fff', margin: '0 0 16px' }}>
            History of Uzbek Foods
          </h1>
          <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.85)', margin: '0', maxWidth: '550px', marginLeft: 'auto', marginRight: 'auto', lineHeight: '1.6' }}>
            Discover the rich culinary heritage of Uzbekistan
          </p>
        </section>
      )}

      {!showPage && [0, 3, 6].map((start) => (
        <section key={start} style={{
          maxWidth: '1200px',
          margin: start === 0 ? '-40px auto 0' : '30px auto 0',
          padding: '0 30px',
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px',
          position: start === 0 ? 'relative' : 'static',
          zIndex: start === 0 ? 2 : 0,
          marginBottom: '60px',
        }}>
          {foods.slice(start, start + 3).map((food) => (
            <div
              key={food.id}
              style={{
                backgroundColor: '#fff', borderRadius: '20px', overflow: 'hidden',
                boxShadow: '0 8px 30px rgba(0,0,0,0.1)', transition: 'transform 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.15)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)'; }}
            >
              <div style={{ height: '220px', overflow: 'hidden' }}>
                <img
                  src={food.image} alt={food.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                />
              </div>
              <div style={{ padding: '24px 22px 22px',
               }}>
                <h3 style={{ fontSize: '12px', fontWeight: '700', color: '#2d6a4f', textTransform: 'uppercase', letterSpacing: '2px', margin: '0 0 6px' }}>{food.name}</h3>
                <h2 style={{ fontSize: '19px', fontWeight: '700', color: '#1a1a2e', margin: '0 0 12px' }}>{food.title}</h2>
                <p style={{ fontSize: '13.5px', color: '#666', lineHeight: '1.7', margin: ' 0 0 20px' }}>
                  {food.description.substring(0, 110)}...
                </p>
                <button
                  onClick={() => setSelectedCard(food)}
                  style={{
                    padding: '11px 0', borderRadius: '50px', border: 'none', cursor: 'pointer',
                    fontSize: '14px', fontWeight: '600', backgroundColor: '#2d6a4f',
                    color: '#fff', width: '100%', transition: 'background 0.3s',
                  }}
                  onMouseEnter={e => e.target.style.backgroundColor = '#1b4332'}
                  onMouseLeave={e => e.target.style.backgroundColor = '#2d6a4f'}
                >View Article</button>
              </div>
            </div>
          ))}
        </section>
      ))}

     
     

     
      {selectedCard && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', zIndex: 1000,
          backdropFilter: 'blur(4px)',
        }} onClick={() => setSelectedCard(null)}>
          <div style={{
            backgroundColor: '#fff', borderRadius: '24px', maxWidth: '600px',
            width: '90%', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
            animation: 'fadeIn 0.3s ease', maxHeight: '90vh', overflowY: 'auto',
          }} onClick={e => e.stopPropagation()}>
            <img src={selectedCard.image} alt={selectedCard.name} style={{ width: '100%', height: '280px', objectFit: 'cover' }} />
            <div style={{ padding: '30px' }}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#2d6a4f', textTransform: 'uppercase', letterSpacing: '2px' }}>{selectedCard.name}</span>
              <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1a1a2e', margin: '8px 0 16px' }}>{selectedCard.title}</h2>
              <p style={{ fontSize: '15px', color: '#555', lineHeight: '1.8', margin: '0 0 24px' }}>{selectedCard.description}</p>
              <button onClick={() => setSelectedCard(null)} style={{
                padding: '12px 32px', borderRadius: '50px', border: 'none',
                cursor: 'pointer', fontSize: '14px', fontWeight: '600',
                backgroundColor: '#2d6a4f', color: '#fff',
              }}>Close</button>
            </div>
          </div>
        </div>
      )}

    
        </div>
      )}

    
export default FoodHistory;
