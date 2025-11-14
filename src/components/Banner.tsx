import { Carousel, CarouselCaption } from 'react-bootstrap'
import './banner.css'

export default function Banner() {
    return (
        <div className="banner-full">
            <Carousel interval={4000} indicators controls fade>
            <Carousel.Item>
                <img 
                className="d-block w-100 banner-img"
                src="https://i.pinimg.com/originals/13/b3/97/13b3971e04ec57d315997109e305d1e1.jpg"
                alt="First slide"
                />
                <CarouselCaption>
                    <h3>Лучшие плюшевые друзья</h3>
                    <p>Со всего мира!</p>
                </CarouselCaption>
                </Carousel.Item>
                <Carousel.Item>
                    <img
                    className="d-block w-100 banner-img"
                    src="https://i.pinimg.com/originals/bd/5c/b9/bd5cb98dd513d8081d36b2490f163f10.jpg"
                    alt="Second slide"
                />
                <CarouselCaption>
                    <h3>Заходите в каталог</h3>
                    <p>И выбирайте лучшего друга малышу</p>
                </CarouselCaption>
                </Carousel.Item>
                </Carousel> 
        </div>
    )
}