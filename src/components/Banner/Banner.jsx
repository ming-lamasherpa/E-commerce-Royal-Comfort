// --- Banner.jsx ---

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { MoveRight } from "lucide-react";

const Banner = () => {
  const products = [
    {
      id: 1,
      title: "Best Furniture collection for your interior",
      subTitle: "Welcome to Royal Comfort",
      image: "/table.jpeg", // Using a generic name for the provided chair image
    },
    {
      id: 2,
      title: "Modern Royal Chair for your living room",
      subTitle: "Explore our exquisite chairs",
      image: "/chair-office.jpeg",
    },
    {
      id: 3,
      title: "Stylish Bed Collection",
      subTitle: "Dream in comfort",
      image: "/coffe-table.jpeg", // You'd replace this with a bed image later
    },
    {
      id: 4,
      title: "Dining Table Collection",
      subTitle: "Gather around style",
      image: "/sofa.jpeg", // You'd replace this with a dining table image later
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true, // Added autoplay for a more dynamic banner
    autoplaySpeed: 3000,
  };

  return (
    <div className="lg-container w-full h-full">
      <div className="slider-container w-full h-full">
        <Slider {...settings}>
          {products.map((product) => (
            <div
              key={product.id}
              className="banner_slide_item flex flex-col md:flex-row items-center justify-between py-10 px-4 md:px-0"
            >
              {/* Banner text */}
              <div className="banner_text text-center md:text-left md:w-1/2 p-4">
                <p className="text-sm font-inter text-[#272343] uppercase font-normal mb-2">
                  {product.subTitle}
                </p>
                <h3 className="text-4xl md:text-6xl text-[#272343] font-inter capitalize leading-tight md:leading-[4rem] max-w-[631px] w-full font-bold mb-5">
                  {product.title}
                </h3>
                <button className="max-w-[171px] w-full flex items-center justify-center gap-2 h-[52px] bg-[#029fae] rounded-lg capitalize text-white cursor-pointer mx-auto md:mx-0 hover:bg-[#028b9c] transition-colors duration-300">
                  shop now <MoveRight />
                </button>
              </div>

              {/* Banner image */}
              <div className="banner_image w-full md:w-1/2 h-full flex items-center justify-center relative mt-8 md:mt-0">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white rounded-full max-w-[700px] w-full h-[700px] absolute -z-10 bg-opacity-70"></div> {/* Subtle background */}
                </div>
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-[500px] md:max-h-[600px] object-contain relative z-10 p-4"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Banner;
