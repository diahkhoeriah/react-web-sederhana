import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import '../assets/css/Home.css'


function Home() {
  return (
    <div>
      <Navbar />
      <div className="wrapper">
        <div className="home-wrapper">
          <div className="left">
            <h1>Welcome to DK Cooks</h1>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellat corporis minus placeat, cum fugit, eius blanditiis ullam qui deleniti maiores dolor ex porro! Voluptatibus voluptatum est molestias adipisci eum fugiat.</p>
          </div>
          <div className="right">
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas sapiente eos quos cumque recusandae minima mollitia hic corporis itaque accusantium quidem, veritatis consequuntur facilis earum at necessitatibus. Dolor, quisquam officiis quibusdam dignissimos voluptatem mollitia minus optio doloribus cum neque aut provident eos corrupti magnam rerum facere labore ea quidem perferendis omnis! Maiores rem odit minima vitae quibusdam voluptatibus deserunt temporibus et autem numquam nobis quae ut, unde sunt ad tenetur consectetur facere dolor nihil veritatis harum nesciunt quam? Eveniet doloribus, incidunt reiciendis voluptatum cum quis officiis ad soluta asperiores, inventore fugiat possimus quod veritatis, iste sint doloremque architecto nisi dolores!</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Home
