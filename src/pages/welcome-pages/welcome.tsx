import { Button } from 'react-bootstrap';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import Logo from '../../assets/images/logo.png';
import Welcome1 from '../../assets/images/welcome/1.png';
import Welcome2 from '../../assets/images/welcome/2.png';
import Welcome3 from '../../assets/images/welcome/3.png';
import './welcome.css';

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        dots: true,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        initialSlide: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

function Welcome() {
  return (
    <div>
      <Container fluid className="p-0 overflow-hidden">
        <Row>
          <Col
            xs={12}
            md={6}
            className="full-height-col d-md-inline-block d-none"
          >
            <div className="slider">
              <Slider {...settings}>
                <div className="slider-slide">
                  <img src={Welcome1} alt="Slide 1" />
                  <p>More Members, More Revenue. Smarter Gym Management.</p>
                </div>
                <div className="slider-slide">
                  <img src={Welcome2} alt="Slide 2" />
                  <p>Automate Payments, Retain Members Effortlessly</p>
                </div>
                <div className="slider-slide">
                  <img src={Welcome3} alt="Slide 3" />
                  <p>Automate Payments, Retain Members Effortlessly</p>
                </div>
              </Slider>
            </div>
          </Col>
          <Col xs={12} md={6}>
            <div className="d-flex flex-column justify-content-center align-items-center vh-100 welcome-right">
              <h1 className="text-center">
                Welcome to
                <span className="d-block my-2">
                  <img src={Logo} alt="logo" />
                </span>
              </h1>
              <Link to="/signup" style={{ textDecoration: 'none' }}>
                <Button className="my-5 btn-green">Gym Owner - Sign Up</Button>
              </Link>
              <Link to="/login" className="link">
                Log In
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Welcome;
