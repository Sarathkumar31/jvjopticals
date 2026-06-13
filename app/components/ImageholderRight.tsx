"use client";

import Image from "next/image";

interface ImageholderRightProps {
  imageSrc: string;
  title: string;
  description: string;
}

const ImageholderRight: React.FC<ImageholderRightProps> = ({
  imageSrc,
  title,
  description,
}) => {
  return (
    <section className="w-full py-10 px-4 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
       

        {/* Content */}
        <div className="w-full md:w-1/2  text-justify md:text-left">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            {title}
          </h2>

          <p className="text-gray-500 leading-relaxed text-xl">
            {description}
          </p>
        </div>


         {/* Image */}
        <div className="w-full md:w-1/2 p-5">
          <div className="relative w-full h-75 md:h-112.5">
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="object-contain  rounded-lg md:object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageholderRight;