import profilePic from "./assets/1694544643568.jpg"


function Card() {
  return (
    <div className="card">
      <img className="card-image" src={profilePic} alt="profile picture" width={'200px'} height={'200px'} />
      <h2 className="card-title">Praise Olaoluwa</h2>
      <p className="card-text">I study Computer science and play Call of Duty Mobile</p>
    </div>
  );
}

export default Card;