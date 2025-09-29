
const stories = [
  {
    name: 'Emily',
    img: require('../assets/img/avatar01.png'),
    summary: '"Lost 20kg and gained confidence! Heartbeat changed my life."',
    full: 'Emily joined Heartbeat with a goal to lose weight and improve her health. Through dedication and the support of our trainers, she lost 20kg, gained muscle, and found a new sense of confidence. Emily now inspires others in our community.'
  },
  {
    name: 'David',
    img: require('../assets/img/avatar02.png'),
    summary: '"Transformed my body and mindset. The trainers are amazing!"',
    full: 'David struggled with motivation until he joined Heartbeat. With personalized coaching and group classes, he transformed both his body and mindset. David is now a regular in our HIIT classes and a role model for new members.'
  }
];

const Success = ({ openModal }) => (
  <section id="success" className="success-section">
    <h2>Success Stories</h2>
    <div className="success-list">
      {stories.map((story, idx) => (
        <div
          className="success-card"
          key={story.name}
          style={{cursor:'pointer'}}
          onClick={() => openModal(
            <div style={{textAlign:'center'}}>
              <img src={story.img} alt={story.name + ' - Success Story'} style={{width:'100px',borderRadius:'50%'}} />
              <h2>{story.name}</h2>
              <p style={{fontStyle:'italic'}}>{story.summary}</p>
              <p style={{marginTop:'1rem'}}>{story.full}</p>
            </div>
          )}
        >
          <img src={story.img} alt={story.name + ' - Success Story'} />
          <h3>{story.name}</h3>
          <p>{story.summary}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Success;
