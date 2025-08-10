import React, { useState } from 'react';

// PlantCard Component
const PlantCard = ({ plant }) => {
  const [isHovered, setIsHovered] = useState(false);
  const styles = {
    plantCard: {
      backgroundColor: 'white',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: isHovered ? '0 12px 35px rgba(0,0,0,0.15)' : '0 8px 25px rgba(0,0,0,0.1)',
      transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
      transition: 'transform 0.3s, box-shadow 0.3s',
      cursor: 'pointer',
      width: '100%',
      maxWidth: '300px',
      margin: '0 auto',
    },
    plantImage: {
      width: '100%',
      height: '250px',
      objectFit: 'cover',
    },
    plantInfo: {
      padding: '1.5rem',
    },
    plantName: {
      fontSize: '1.3rem',
      fontWeight: 'bold',
      marginBottom: '0.5rem',
      color: '#2d5016',
    },
    plantPrice: {
      fontSize: '1.2rem',
      color: '#4a7c59',
      fontWeight: 'bold',
      marginBottom: '1rem',
    },
  };

  return (
    <div
      style={styles.plantCard}
      onMouseOver={() => setIsHovered(true)}
      onMouseOut={() => setIsHovered(false)}
    >
      <img src={plant.image} alt={plant.name} style={styles.plantImage} />
      <div style={styles.plantInfo}>
        <h3 style={styles.plantName}>{plant.name}</h3>
        <p style={styles.plantPrice}>{plant.price}</p>
      </div>
    </div>
  );
};

// ServiceCard Component
const ServiceCard = ({ icon, title, description }) => {
  const styles = {
    serviceCard: {
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '15px',
      textAlign: 'center',
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
      color: '#2d5016',
      width: '100%',
      maxWidth: '300px',
      margin: '0 auto',
    },
    serviceIcon: {
      fontSize: '3rem',
      marginBottom: '1rem',
    },
  };

  return (
    <div style={styles.serviceCard}>
      <div style={styles.serviceIcon}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

// Header Component
const Header = ({ activeSection, setActiveSection }) => {
  const styles = {
    header: {
      background: 'linear-gradient(135deg, #2d5016 0%, #4a7c59 100%)',
      color: 'white',
      padding: '1rem 0',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
      width: '100%',
    },
    nav: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 2rem',
      width: '100%',
      boxSizing: 'border-box',
    },
    logo: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
    },
    navLinks: {
      display: 'flex',
      listStyle: 'none',
      gap: '2rem',
      margin: 0,
      padding: 0,
    },
    navLink: {
      color: 'white',
      textDecoration: 'none',
      padding: '0.7rem 1.5rem',
      borderRadius: '5px',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      fontSize: '1.1rem',
      fontWeight: 'bold',
    },
  };

  const sections = ['home', 'plants', 'about', 'contact'];

  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        <div style={styles.logo}>🌿 Mahavir Nursery</div>
        <ul style={styles.navLinks}>
          {sections.map((section) => (
            <li key={section}>
              <a
                style={{
                  ...styles.navLink,
                  backgroundColor:
                    activeSection === section ? 'rgba(255, 255, 255, 0.3)' : 'transparent',
                }}
                onClick={() => setActiveSection(section)}
                onMouseOver={(e) => (e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)')}
                onMouseOut={(e) =>
                  (e.target.style.backgroundColor =
                    activeSection === section ? 'rgba(255, 255, 255, 0.3)' : 'transparent')
                }
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

// Footer Component
const Footer = () => {
  const styles = {
    footer: {
      backgroundColor: '#2d5016',
      color: 'white',
      textAlign: 'center',
      width: '100%',
      padding: '2rem 0',
    },
    contactInfo: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem',
      marginBottom: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 2rem',
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.contactInfo}>
        <div>
          <h3>Visit Us</h3>
          <p>Experience our beautiful nursery in person and see the wide variety of plants we have to offer. Our nursery is designed to inspire and educate, providing a peaceful environment where you can explore and learn about different plant species.</p>
        </div>
        <div>
          <h3>Follow Us</h3>
          <p>Stay updated with our latest plants, offers, and gardening tips on our social media channels. We regularly post about new arrivals, gardening tips, and special promotions, so you won't miss out on anything.</p>
        </div>
        <div>
          <h3>Support</h3>
          <p>Expert plant care advice when you need it. Our team is always ready to help with any questions or concerns you may have about your plants. We offer personalized consultations to ensure your plants thrive in their environment.</p>
        </div>
      </div>
      <hr
        style={{
          border: 'none',
          borderTop: '1px solid rgba(255,255,255,0.2)',
          margin: '2rem 0 1rem',
        }}
      />
      <p>
        &copy; 2025 Mahavir Nursery. All rights reserved. | Pranam Bande
      </p>
    </footer>
  );
};

// Main Component
const MahavirNursery = () => {
  const [activeSection, setActiveSection] = useState('home');

  const plants = [
    {
      id: 1,
      name: 'Fiddle Leaf Fig',
      price: '₹899',
      image: 'https://unlimitedgreens.com/cdn/shop/files/image-_13_de8417c6-47a6-4faf-acfa-af1e5d21f3a1.jpg?crop=center&height=600&v=1745919225&width=600',
      category: 'Indoor',
    },
    {
      id: 2,
      name: 'Snake Plant',
      price: '₹599',
      image: 'https://plantsguru.com/cdn/shop/files/Sansevieria_Trifasciata_Small_-_Snake_Plant.jpg?v=1746105034&width=1500',
      category: 'Indoor',
    },
    {
      id: 3,
      name: 'Monstera Deliciosa',
      price: '₹1299',
      image: 'https://www.plantlovers.eu/cdn/shop/files/MG_9527.jpg?v=1743766396',
      category: 'Indoor',
    },
    {
      id: 4,
      name: 'Jasmine Plant',
      price: '₹399',
      image: 'https://m.media-amazon.com/images/I/61owzGZNSqL._UF1000,1000_QL80_.jpg',
      category: 'Outdoor',
    },
    {
      id: 5,
      name: 'Rose Bush',
      price: '₹799',
      image: 'https://rukminim2.flixcart.com/image/704/844/xif0q/plant-sapling/p/x/v/perennial-no-yes-beautiful-grafted-thousand-flowers-rose-flower-original-imaggjuvcafrhg9k.jpeg?q=90&crop=false',
      category: 'Outdoor',
    },
    {
      id: 6,
      name: 'Tulsi Plant',
      price: '₹299',
      image: 'https://rukminim2.flixcart.com/image/704/844/xif0q/plant-sapling/t/z/s/no-annual-yes-live-tulsi-holy-basil-plant-with-nursery-pot-1-pot-original-imagn4kdzah82rn8.jpeg?q=90&crop=false',
      category: 'Medicinal',
    },
  ];

  const styles = {
    appContainer: {
      fontFamily: 'Arial, sans-serif',
      margin: 0,
      padding: 0,
      backgroundColor: '#f8fff8',
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
    },
    mainContent: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
    },
    section: {
      padding: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box',
      flex: 1,
    },
    heroSection: {
      width: '100%',
      height: '100vh',
      backgroundImage: "url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&h=600&fit=crop')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      textAlign: 'center',
    },
    heroContent: {
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      padding: '2rem',
      borderRadius: '15px',
    },
    button: {
      backgroundColor: '#4a7c59',
      color: 'white',
      border: 'none',
      padding: '12px 30px',
      fontSize: '1.1rem',
      borderRadius: '25px',
      cursor: 'pointer',
      transition: 'all 0.3s',
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    },
  };

  const renderHome = () => (
    <div>
      <div style={styles.heroSection}>
        <div style={styles.heroContent}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Welcome to Mahavir Nursery
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            Your trusted partner for beautiful plants and garden solutions. We provide a wide range of plants and gardening services to help you create the perfect green space. Whether you're looking to enhance your home, office, or outdoor area, we have the plants and expertise to make it happen.
          </p>
          <button
            style={styles.button}
            onClick={() => setActiveSection('plants')}
            onMouseOver={(e) => e.target.style.backgroundColor = '#3a6249'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#4a7c59'}
          >
            Explore Plants
          </button>
        </div>
      </div>
      <div style={styles.section}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d5016' }}>
          Our Services
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginTop: '2rem',
          justifyContent: 'center',
        }}>
          <ServiceCard
            icon="🌱"
            title="Plant Consultation"
            description="Expert advice on choosing the right plants for your space and climate. Our consultants are trained horticulturists with years of experience in helping you select the best plants for your environment."
          />
          <ServiceCard
            icon="🚚"
            title="Home Delivery"
            description="Safe delivery of plants right to your doorstep with care instructions. We ensure that your plants arrive in perfect condition and provide detailed care instructions to help them thrive."
          />
          <ServiceCard
            icon="🛠️"
            title="Garden Setup"
            description="Complete garden design and setup services for your home or office. We provide everything from soil preparation to final planting, ensuring a seamless experience."
          />
          <ServiceCard
            icon="💚"
            title="Plant Care"
            description="Ongoing maintenance and care services for your garden. Our team provides regular check-ups and necessary treatments to keep your garden looking its best."
          />
        </div>
      </div>
      <div style={styles.section}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d5016' }}>
          Our Commitment to Sustainability
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          At Mahavir Nursery, we are committed to sustainability and environmentally friendly practices. We believe in the importance of preserving our planet for future generations and strive to incorporate sustainable methods in all aspects of our business. From using organic fertilizers to promoting water conservation techniques, we aim to reduce our environmental footprint and encourage our customers to do the same.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          Our nursery features a variety of native plants that require less water and are well-suited to the local climate, reducing the need for excessive watering and chemical treatments. We also offer workshops and resources on sustainable gardening practices, helping our community to grow beautiful, eco-friendly gardens. Our commitment to sustainability extends to our packaging, where we use recycled and biodegradable materials whenever possible.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          We are dedicated to educating our customers about the benefits of sustainable gardening and how they can contribute to a healthier environment. By choosing Mahavir Nursery, you are supporting a business that prioritizes the well-being of our planet and future generations.
        </p>
      </div>
      <div style={styles.section}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d5016' }}>
          Gardening Tips and Resources
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          At Mahavir Nursery, we believe that knowledge is the key to successful gardening. That's why we offer a wealth of resources and tips to help you get the most out of your plants. Whether you're a beginner or an experienced gardener, our resources can provide valuable insights and guidance.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          Our gardening tips cover a wide range of topics, from basic plant care to advanced techniques for creating stunning garden designs. We also offer workshops and classes where you can learn from our experts and gain hands-on experience. Our goal is to empower you with the knowledge and skills you need to create a thriving garden.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          In addition to our tips and workshops, we provide a variety of resources such as planting guides, care sheets, and seasonal gardening calendars. These resources are designed to help you stay on track and ensure your garden is always at its best. We are committed to supporting you throughout your gardening journey.
        </p>
      </div>
    </div>
  );

  const renderPlants = () => (
    <div>
      <div style={styles.heroSection}>
        <div style={styles.heroContent}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Explore Our Plant Collection
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            Discover our diverse collection of plants, carefully curated to bring beauty and life to any space. Whether you're looking for indoor plants to brighten up your home, outdoor plants to enhance your garden, or medicinal plants for their health benefits, we have something for everyone.
          </p>
          <button
            style={styles.button}
            onClick={() => setActiveSection('contact')}
            onMouseOver={(e) => e.target.style.backgroundColor = '#3a6249'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#4a7c59'}
          >
            Contact Us for More Information
          </button>
        </div>
      </div>
      <div style={styles.section}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d5016' }}>
          Indoor Plants
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          Our indoor plants are perfect for adding a touch of greenery to your living spaces. They are selected for their ability to thrive in indoor conditions and for their air-purifying qualities. From the elegant Fiddle Leaf Fig to the hardy Snake Plant, our indoor collection offers a range of options to suit different tastes and preferences.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          Indoor plants not only enhance the aesthetic appeal of your home but also contribute to a healthier living environment. They can improve air quality, reduce stress, and boost your mood. Our collection includes a variety of plants that are easy to care for and can adapt to different light conditions.
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginTop: '2rem'
        }}>
          {plants.filter(plant => plant.category === 'Indoor').map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>
      </div>
      <div style={styles.section}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d5016' }}>
          Outdoor Plants
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          Our outdoor plants are ideal for creating beautiful gardens, balconies, and outdoor spaces. They are chosen for their ability to thrive in various weather conditions and for their vibrant colors and textures. From the fragrant Jasmine Plant to the classic Rose Bush, our outdoor collection offers a range of options to suit different garden styles.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          Outdoor plants can transform your garden into a lush and inviting space. They provide shade, attract pollinators, and create a serene environment. Our collection includes a variety of plants that are well-suited to the local climate and require minimal maintenance.
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginTop: '2rem'
        }}>
          {plants.filter(plant => plant.category === 'Outdoor').map((plant) => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>
      </div>
    </div>
  );

  const renderAbout = () => (
    <div>
      <div style={styles.heroSection}>
        <div style={styles.heroContent}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            About Mahavir Nursery
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            Established in 1995, Mahavir Nursery has been serving the community with high-quality plants, expert gardening advice, and exceptional customer service for over 25 years. We believe that everyone deserves to have a little piece of nature in their lives, and we are dedicated to making that a reality for our customers.
          </p>
          <button
            style={styles.button}
            onClick={() => setActiveSection('contact')}
            onMouseOver={(e) => e.target.style.backgroundColor = '#3a6249'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#4a7c59'}
          >
            Get in Touch
          </button>
        </div>
      </div>
      <div style={styles.section}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d5016' }}>
          Our Story
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          Our journey began with a small selection of plants and a passion for gardening. Over the years, we have grown into a trusted name in the community, known for our quality plants and exceptional service. Our nursery is a place where garden enthusiasts can learn, share, and grow together.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          We offer a wide range of services including plant consultation, home delivery, garden setup, and ongoing plant care. Our team of experts is always ready to assist you with any questions or concerns you may have about your plants. Whether you're a seasoned gardener or just starting out, Mahavir Nursery is your go-to destination for all things green.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          At Mahavir Nursery, we believe that gardening is a journey, and we are here to make that journey as enjoyable and successful as possible. Our knowledgeable staff is always on hand to provide personalized advice and support, helping you to create a garden that reflects your unique style and preferences.
        </p>
      </div>
      <div style={styles.section}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d5016' }}>
          Our Mission and Values
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          Our mission is to help you create beautiful, thriving gardens that bring joy and tranquility to your daily life. We are committed to providing high-quality plants and exceptional customer service. Our values are rooted in sustainability, community, and a love for nature.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          We believe in the importance of preserving our planet for future generations and strive to incorporate sustainable methods in all aspects of our business. From using organic fertilizers to promoting water conservation techniques, we aim to reduce our environmental footprint and encourage our customers to do the same.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          Our nursery is more than just a place to buy plants; it's a hub for garden enthusiasts to come together, learn, and grow. We host regular events and workshops where you can learn new skills, meet fellow gardeners, and get inspired. Our community is at the heart of everything we do, and we are committed to fostering a love for gardening in everyone who visits us.
        </p>
      </div>
    </div>
  );

  const renderContact = () => (
    <div>
      <div style={styles.heroSection}>
        <div style={styles.heroContent}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Contact Mahavir Nursery
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            We'd love to hear from you! Whether you have a question about our plants, need gardening advice, or want to learn more about our services, feel free to reach out. Our team is here to help and provide the support you need.
          </p>
          <button
            style={styles.button}
            onClick={() => setActiveSection('home')}
            onMouseOver={(e) => e.target.style.backgroundColor = '#3a6249'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#4a7c59'}
          >
            Back to Home
          </button>
        </div>
      </div>
      <div style={styles.section}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d5016' }}>
          Visit Us
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          Experience our beautiful nursery in person and see the wide variety of plants we have to offer. Our nursery is designed to inspire and educate, providing a peaceful environment where you can explore and learn about different plant species.
        </p>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', marginBottom: '1rem' }}>
            123 Garden Street<br />Green Valley, Pune XXXXXX
          </p>
        </div>
      </div>
      <div style={styles.section}>
        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d5016' }}>
          Get in Touch
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#666', maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '1rem' }}>
          We're here to help! Whether you have a question, need advice, or want to learn more about our services, feel free to reach out. Our team is dedicated to providing the support and information you need to create a beautiful and thriving garden.
        </p>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input type="text" placeholder="Your Name" style={{ padding: '0.5rem', borderRadius: '5px', border: '1px solid #f7ececff', width: '100%' }} />
            <input type="email" placeholder="Your Email" style={{ padding: '0.5rem', borderRadius: '5px', border: '1px solid #ccc', width: '100%' }} />
            <textarea placeholder="Your Message" style={{ padding: '0.5rem', borderRadius: '5px', border: '1px solid #ccc', height: '150px', width: '100%' }} />
            <button type="submit" style={{ ...styles.button, alignSelf: 'center' }}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.appContainer}>
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main style={styles.mainContent}>
        {activeSection === 'home' && renderHome()}
        {activeSection === 'plants' && renderPlants()}
        {activeSection === 'about' && renderAbout()}
        {activeSection === 'contact' && renderContact()}
      </main>
      <Footer />
    </div>
  );
};

export default MahavirNursery;
