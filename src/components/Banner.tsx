import { Carousel, CarouselCaption } from 'react-bootstrap'
// import './banner.css'

export default function Banner() {
    return (
        <div className="banner-full">
            <Carousel interval={4000} indicators controls fade>
            <Carousel.Item>
                <img 
                className="d-block w-100 banner-img"
                src="https://c4.wallpaperflare.com/wallpaper/849/329/265/easter-egg-bunny-toy-wallpaper-preview.jpg"
                alt="First slide"
                />
                <Carousel.Caption>
                    <h3>Hot Deals</h3>
                    <p>Save big on popular gadgets</p>
                </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img
                    className="d-block w-100 banner-img"
                    src="https://i.pinimg.com/736x/5b/74/0e/5b740e66c35e089d29bc5629bd627599.jpg"
                    alt="Second slide"
                />
                <Carousel.Caption>
                    <h3>New Arrivals</h3>
                    <p>Check the latest products</p>
                </Carousel.Caption>
                </Carousel.Item>
                </Carousel> 
        </div>
    )
}