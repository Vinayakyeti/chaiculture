import React from 'react';

const FlavorHighlights = () => {
  const flavors = [
    { name: "Heritage Masala Fusion", desc: "Bold, spice-forward morning chai" },
    { name: "Zesty Ginger Elixir", desc: "Invigorating warmth and focus" },
    { name: "Royal Cardamom Bloom", desc: "Fragrant and refined moment" },
    { name: "Kesar Saffron Gold", desc: "Luxurious chai crafted for special occasions" }
  ];

  return (
    <section className="flavor-highlights fade-in delay-1">
      <h3 className="flavor-heading">Our Signature Blends</h3>
      <div className="flavor-grid">
        {flavors.map((flavor, index) => (
          <div key={index} className="flavor-item">
            <span className="flavor-name">{flavor.name}</span>
            <span className="flavor-desc">{flavor.desc}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FlavorHighlights;
