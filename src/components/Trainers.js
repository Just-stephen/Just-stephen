
const trainerData = [
  {
    name: 'John Doe',
    img: require('../assets/img/trainer.png'),
    title: 'Strength & Conditioning',
    bio: 'John has 10+ years of experience helping members build muscle and improve performance. Certified in advanced strength training.',
    details: 'John is a certified strength coach with a passion for helping people reach their full potential. He specializes in powerlifting, Olympic lifts, and injury prevention.'
  },
  {
    name: 'Jane Smith',
    img: require('../assets/img/avatar01.png'),
    title: 'Yoga & Wellness',
    bio: 'Jane specializes in yoga, flexibility, and holistic wellness. She is passionate about helping people find balance and peace.',
    details: 'Jane is a registered yoga teacher and wellness coach. She offers group and private yoga sessions, meditation, and nutrition advice.'
  },
  {
    name: 'Mike Lee',
    img: require('../assets/img/avatar02.png'),
    title: 'Cardio Specialist',
    bio: 'Mike is a cardio and HIIT expert, known for his energetic classes and personalized coaching for all fitness levels.',
    details: 'Mike leads HIIT, bootcamp, and cardio classes. He is known for his motivational style and ability to help members break through plateaus.'
  }
];

const Trainers = ({ openModal }) => (
  <section id="trainers" className="trainers-section">
    <h2>Our Trainers</h2>
    <div className="trainers-list">
      {trainerData.map((trainer, idx) => (
        <div
          className="trainer-card"
          key={trainer.name}
          onClick={() => openModal(
            <div style={{textAlign:'center'}}>
              <img src={trainer.img} alt={trainer.name} style={{width:'100px',borderRadius:'50%'}} />
              <h2>{trainer.name}</h2>
              <h4>{trainer.title}</h4>
              <p>{trainer.bio}</p>
              <p style={{marginTop:'1rem'}}>{trainer.details}</p>
            </div>
          )}
          style={{cursor:'pointer'}}
        >
          <img src={trainer.img} alt={trainer.name + ' - ' + trainer.title} />
          <h3>{trainer.name}</h3>
          <p>{trainer.title}</p>
          <p className="trainer-bio">{trainer.bio}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Trainers;
